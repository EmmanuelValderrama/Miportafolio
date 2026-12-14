# Security Summary

**Reviewed Files:** `index.html`, `styles.css`, `script.js`, `theme-init.js`, `server.js`, `scripts/fetch_platzi.py`, `data/certificates.json`, `package.json`, `.github/workflows/update-platzi.yml`, `robots.txt`, `sitemap.xml`

**Issues Resolved:** 9 client/server security, resilience, and privacy findings resolved; zero exposed credentials, zero `innerHTML`/`document.write` sinks, and zero dependency vulnerabilities detected (`bun audit`: 67 packages checked, 0 vulnerabilities).

### Issues Resolved

| Severity | Area | Finding | Remediation |
| --- | --- | --- | --- |
| High | Content Security Policy | No CSP header/meta tag was present, and inline script (`theme-init`) + inline DOM `style` attributes/mutations prevented strict script/style isolation. | Moved theme bootstrap to `theme-init.js`, replaced inline `--delay` and JS `.style.*` mutations with CSS utility classes (`.delay-1`..`.delay-3`, `.tone-*`, `.github-state-msg`) and SVG `<rect>` bars, and added `<meta http-equiv="Content-Security-Policy">` (`default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; ... object-src 'none'`). |
| Medium | Storage & JSON Parsing | `getStoredGithubCache()` and `getStoredPlatziCache()` checked only top-level truthiness after `JSON.parse` without validating array/record schema or cleaning corrupt `localStorage` entries. | Added `isValidGithubPayload`, `sanitizeGithubPayload`, and `isValidPlatziPayload` validators; malformed or unexpected structures now trigger `localStorage.removeItem(...)` and safe fallback/re-fetch. |
| Medium | External API Resilience | Direct GitHub API calls had no request timeout and collapsed HTTP `403`/`429` rate limits, offline/network errors, and empty payloads into one generic failure. | Added `fetchWithTimeout` backed by `AbortController` (`8000 ms`), explicit `403`/`429` (`rate_limit`) and offline/timeout (`offline`) error classification, and tailored retry UI messages. |
| Medium | Privacy / Anti-Scraping | Personal email (`emanuelvalderrama234@gmail.com`) was exposed in plain text and `mailto:` links inside `index.html`. | Split and encoded user/domain parts in `data-u`/`data-d` attributes with safe fallback link text (`"Ver correo electrónico"` / `"Abrir correo ↗"`) and click-time assembly via `decodeEmailAddress`. |
| Low | HTTP & Referrer Hardening | Missing `Referrer-Policy` meta and Express HTTP security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`). | Added `<meta name="referrer" content="strict-origin-when-cross-origin">` in `index.html` and security headers middleware + static path blocking (`/walkthrough.md`, `/bun.lock`) in `server.js`. |
| Low | External Subresource Hardening | Google Fonts `<link>` lacked `crossorigin="anonymous"`; static generator `fetch_platzi.py` did not validate `platzi.com` HTTPS origin before HTML output. | Added `crossorigin="anonymous"` to Google Fonts `<link>` (SRI omitted intentionally because Google Fonts serves User-Agent-specific CSS) and enforced `https://*.platzi.com` check in `fetch_platzi.py`. |

### Safeguards Verified

| Check | Scope | Result |
| --- | --- | --- |
| DOM XSS sinks (`innerHTML`, `insertAdjacentHTML`, `outerHTML`, `document.write`, `eval`) | `index.html`, `script.js`, `theme-init.js` | Verified absent; all API-derived strings rendered via `textContent` and `createElement` / `createElementNS`. |
| URL allowlist enforcement | `script.js`, `server.js`, `scripts/fetch_platzi.py` | Verified `sanitizeGithubUrl` (`https://github.com`) and `sanitizePlatziUrl` (`https://platzi.com`) reject `javascript:`, `data:`, `http:`, and third-party domains. |
| External link tabnabbing protection | All `target="_blank"` anchors in `index.html`, `script.js`, `scripts/fetch_platzi.py` | Verified every external anchor includes `rel="noopener noreferrer"`. |
| Secret & mixed-content scan | Entire repository | Verified zero hardcoded tokens/keys and zero `http://` external resource URLs. |
| Dependency vulnerabilities | `bun.lock` / `package.json` | Verified 0 vulnerabilities across 67 checked packages. |

## PoC Verification

### 1. API XSS & Malicious URL Sanitization Trace
- **Attack Vector:** Compromised or unexpected API JSON containing `<img src=x onerror=alert(1)>` in a repository name and `javascript:alert(document.domain)` in `html_url` / credential `url`.
- **Execution Path:**
  1. `normalizeClientGithubPayload` (`script.js`) and `normalizeRepos` (`server.js`) pass every URL through `sanitizeGithubUrl`, which parses via `new URL(rawUrl)` and accepts only `https:` on `github.com` or `*.github.com`; `javascript:` falls back to `https://github.com/EmmanuelValderrama`.
  2. `buildHorizontalBarCard` creates `<a>` elements and assigns `link.textContent = ...` rather than HTML interpolation, neutralizing HTML/script payloads as plain text.
  3. Certificate URLs pass through `sanitizePlatziUrl` before assignment to `link.href`.
- **Outcome:** Neither markup injection nor `javascript:` URI navigation can execute.

### 2. Corrupted `localStorage` Cache Rejection Trace
- **Attack Vector / Fault:** Storing malformed JSON (`"{bad-json"`) or schema-invalid JSON (`{"savedAt":9999999999999,"data":{"events":"not-an-array"}}`) under `portfolio-github-cache-v2` or `portfolio-platzi-cache-v1`.
- **Execution Path:**
  1. `getStoredGithubCache()` catches `JSON.parse` errors or evaluates `isValidGithubPayload(parsed.data)` -> returns `false`.
  2. Cache key is deleted via `localStorage.removeItem(...)` and `null` is returned cleanly.
  3. `loadGithubActivity` / `loadPlatziCertificates` fall back to live network fetch or verified static HTML without throwing unhandled exceptions.
- **Outcome:** Corrupt or tampered cache payloads are evicted automatically.

### 3. Strict CSP & Error-Resilience Trace
- **Attack Vector / Fault:** Attempting inline `<script>` execution, inline `style="..."` injection, or simulated GitHub `403`/`429` / network timeout.
- **Execution Path:**
  1. Browser enforces `<meta http-equiv="Content-Security-Policy">` (`script-src 'self'`, `style-src 'self' https://fonts.googleapis.com`, `object-src 'none'`), blocking any injected inline scripts or inline style tags.
  2. `fetchWithTimeout` aborts stalled fetches at `8000 ms` via `AbortController`, and HTTP `403`/`429` responses map to `errorType = "rate_limit"` so `createGithubFallbackNode` renders the explicit rate-limit/retry notice instead of leaving loading text stuck.
- **Outcome:** Zero inline execution surface and deterministic user-facing recovery across failure modes.
