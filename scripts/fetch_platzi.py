#!/usr/bin/env python3
"""
Importa automáticamente los certificados públicos de Platzi.

Cómo funciona:
1. Descarga el perfil público de Platzi.
2. Lee el bloque JSON-LD "ProfilePage", que Platzi publica para SEO.
3. Extrae nombre, fecha y enlace de cada certificado.
4. Regenera las tarjetas dentro de index.html (entre los marcadores
   PLATZI_CERTIFICATES_START y PLATZI_CERTIFICATES_END).
5. Guarda una copia de los datos en data/certificates.json.

Uso:
    python3 scripts/fetch_platzi.py

El GitHub Action .github/workflows/update-platzi.yml ejecuta este script
cada semana y también se puede lanzar manualmente desde la pestaña Actions.
"""

from __future__ import annotations

import html
import json
import re
import sys
import time
from datetime import datetime
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlparse
from urllib.request import Request, urlopen

# ---------------------------------------------------------------------------
# Configuración: cambia estos valores si tu usuario de Platzi cambia.
# ---------------------------------------------------------------------------
USERNAME = "emanuelvalderrama234"
PROFILE_URL = f"https://platzi.com/p/{USERNAME}/"

ROOT = Path(__file__).resolve().parent.parent
INDEX_PATH = ROOT / "index.html"
DATA_PATH = ROOT / "data" / "certificates.json"

START_MARKER = "<!-- PLATZI_CERTIFICATES_START -->"
END_MARKER = "<!-- PLATZI_CERTIFICATES_END -->"

USER_AGENTS = [
    (
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
    ),
    (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36"
    ),
]

SPANISH_MONTHS = {
    1: "ene",
    2: "feb",
    3: "mar",
    4: "abr",
    5: "may",
    6: "jun",
    7: "jul",
    8: "ago",
    9: "sep",
    10: "oct",
    11: "nov",
    12: "dic",
}


def fetch_html(url: str) -> str:
    """Descarga el perfil con reintentos y un User-Agent de navegador."""
    last_error: Exception | None = None

    for attempt, user_agent in enumerate(USER_AGENTS, start=1):
        request = Request(
            url,
            headers={
                "User-Agent": user_agent,
                "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
                "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
            },
        )

        try:
            with urlopen(request, timeout=30) as response:
                charset = response.headers.get_content_charset() or "utf-8"
                return response.read().decode(charset, errors="replace")
        except (HTTPError, URLError, TimeoutError) as error:
            last_error = error
            print(f"Intento {attempt} fallido: {error}", file=sys.stderr)
            if attempt < len(USER_AGENTS):
                time.sleep(2)

    raise RuntimeError(f"No se pudo descargar {url}: {last_error}")


def sanitize_platzi_url(raw_url: str) -> str:
    """Valida que la URL pertenezca a platzi.com sobre HTTPS."""
    try:
        parsed = urlparse(raw_url)
        host = (parsed.hostname or "").lower()
        if parsed.scheme == "https" and (host == "platzi.com" or host.endswith(".platzi.com")):
            return raw_url
    except Exception:
        pass
    return PROFILE_URL


def extract_certificates(html_text: str) -> list[dict[str, str]]:
    """Extrae los certificados del JSON-LD ProfilePage de Platzi."""
    blocks = re.findall(
        r'<script type="application/ld\+json">(.*?)</script>',
        html_text,
        flags=re.DOTALL,
    )

    for block in blocks:
        try:
            data = json.loads(block)
        except json.JSONDecodeError:
            continue

        if data.get("@type") != "ProfilePage":
            continue

        person = data.get("mainEntity", {})
        credentials = person.get("hasCredential", [])

        if not isinstance(credentials, list):
            continue

        certificates: list[dict[str, str]] = []
        seen_urls: set[str] = set()

        for credential in credentials:
            name = (credential.get("name") or "").strip()
            raw_url = (credential.get("url") or "").strip()
            date = (credential.get("dateCreated") or "").strip()

            if not name or not raw_url or not date:
                continue

            url = sanitize_platzi_url(raw_url)
            if url in seen_urls:
                continue

            seen_urls.add(url)
            certificates.append(
                {
                    "name": name,
                    "url": url,
                    "date": date[:10],
                    "year": date[:4],
                }
            )

        certificates.sort(key=lambda item: (item["date"], item["name"]), reverse=True)
        return certificates

    raise RuntimeError(
        "No se encontró el bloque JSON-LD ProfilePage. "
        "Puede que Platzi haya cambiado su perfil público."
    )


def spanish_date(iso_date: str) -> str:
    """Devuelve una fecha legible en español, por ejemplo 'dic 2026'."""
    try:
        parsed = datetime.strptime(iso_date, "%Y-%m-%d")
    except ValueError:
        return iso_date
    return f"{SPANISH_MONTHS[parsed.month]} {parsed.year}"


def render_cards(certificates: list[dict[str, str]]) -> str:
    """Genera el HTML de las tarjetas con la misma estructura del diseño."""
    cards: list[str] = []

    for index, certificate in enumerate(certificates):
        delay_step = index % 3
        delay_class = f" delay-{delay_step}" if delay_step else ""

        name = html.escape(certificate["name"])
        url = html.escape(certificate["url"], quote=True)
        date = html.escape(certificate["date"], quote=True)
        year = html.escape(certificate["year"])
        date_label = html.escape(spanish_date(certificate["date"]))

        cards.append(
            f'''          <article class="cert-card reveal{delay_class}">
            <div class="cert-head">
              <span class="cert-badge">Platzi</span>
              <span class="cert-year">{year}</span>
            </div>
            <h3 class="cert-title">{name}</h3>
            <p class="cert-meta"><span data-i18n="certs.approved">Aprobado en</span> <time datetime="{date}" data-cert-date>{date_label}</time></p>
            <a class="cert-link" href="{url}" target="_blank" rel="noopener noreferrer">
              <span data-i18n="certs.view">Ver certificado</span>
              <span aria-hidden="true">↗</span>
            </a>
          </article>'''
        )

    return "\n".join(cards)


def update_index(
    index_text: str, cards_html: str, certificate_count: int, learning_paths_count: int
) -> str:
    """Sustituye el bloque de tarjetas y actualiza el contador."""
    pattern = re.compile(
        re.escape(START_MARKER) + r".*?" + re.escape(END_MARKER),
        flags=re.DOTALL,
    )

    if not pattern.search(index_text):
        raise RuntimeError(
            "No se encontraron los marcadores PLATZI_CERTIFICATES_START/END "
            "en index.html."
        )

    replacement = f"{START_MARKER}\n{cards_html}\n          {END_MARKER}"
    index_text = pattern.sub(lambda _: replacement, index_text, count=1)

    index_text = re.sub(
        r'(<dd id="platzi-count">)\d+(</dd>)',
        rf"\g<1>{certificate_count:02d}\g<2>",
        index_text,
        count=1,
    )

    index_text = re.sub(
        r'(<span id="platzi-routes-count">)\d+(</span>)',
        rf"\g<1>{learning_paths_count:02d}\g<2>",
        index_text,
        count=1,
    )

    if learning_paths_count > 0:
        index_text = re.sub(
            r'(<section class="section routes-section" id="rutas")\s+hidden',
            r"\1",
            index_text,
            count=1,
        )
        index_text = re.sub(
            r'(<a href="#rutas" id="nav-routes-link"[^>]*?)\s+hidden',
            r"\1",
            index_text,
            count=1,
        )
    else:
        index_text = re.sub(
            r'(<section class="section routes-section" id="rutas")(?!\s+hidden)',
            r"\1 hidden",
            index_text,
            count=1,
        )
        index_text = re.sub(
            r'(<a href="#rutas" id="nav-routes-link"[^>]*?)(?<!hidden)(>)',
            r"\1 hidden\2",
            index_text,
            count=1,
        )

    return index_text


def write_if_changed(path: Path, content: str) -> bool:
    """Escribe el archivo solo si el contenido cambió."""
    path.parent.mkdir(parents=True, exist_ok=True)

    if path.exists() and path.read_text(encoding="utf-8") == content:
        return False

    path.write_text(content, encoding="utf-8")
    return True


def main() -> int:
    print(f"Descargando {PROFILE_URL} ...")
    page = fetch_html(PROFILE_URL)

    certificates = extract_certificates(page)

    if not certificates:
        raise RuntimeError("El perfil no devolvió certificados.")

    total_match = re.search(r'"certificatesTotal":(\d+)', page)
    if total_match:
        total = int(total_match.group(1))
        if total > len(certificates):
            print(
                f"Advertencia: Platzi reporta {total} certificados, "
                f"pero el JSON-LD solo incluye {len(certificates)}. "
                "Puede que el perfil esté paginado.",
                file=sys.stderr,
            )

    learning_paths_match = re.search(
        r'data-qa="profile-stat-learning-paths"[^>]*>'
        r'<span[^>]*>(\d+)</span>',
        page,
    )
    learning_paths_count = (
        int(learning_paths_match.group(1)) if learning_paths_match else 0
    )

    index_text = INDEX_PATH.read_text(encoding="utf-8")
    updated_index = update_index(
        index_text,
        render_cards(certificates),
        len(certificates),
        learning_paths_count,
    )

    data = {
        "source": PROFILE_URL,
        "username": USERNAME,
        "count": len(certificates),
        "learning_paths_count": learning_paths_count,
        "certificates": certificates,
    }
    data_text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"

    index_changed = write_if_changed(INDEX_PATH, updated_index)
    data_changed = write_if_changed(DATA_PATH, data_text)

    print(f"\n{len(certificates)} certificados importados de @{USERNAME}:")
    for certificate in certificates:
        print(f"  - {certificate['date']}  {certificate['name']}")

    print(f"\nindex.html: {'actualizado' if index_changed else 'sin cambios'}")
    print(f"data/certificates.json: {'actualizado' if data_changed else 'sin cambios'}")

    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as error:  # noqa: BLE001
        print(f"\nError: {error}", file=sys.stderr)
        raise SystemExit(1)
