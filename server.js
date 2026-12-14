import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const GITHUB_USERNAME = "EmmanuelValderrama";
const GITHUB_CACHE_TTL_MS = 10 * 60 * 1000;

const PLATZI_USERNAME = "emanuelvalderrama234";
const PLATZI_PROFILE_URL = `https://platzi.com/p/${PLATZI_USERNAME}/`;
const PLATZI_CACHE_TTL_MS = 60 * 60 * 1000;
const PLATZI_DATA_PATH = path.join(__dirname, "data", "certificates.json");

let githubCache = {
  data: null,
  expiresAt: 0,
};

let platziCache = {
  data: null,
  expiresAt: 0,
};

function sanitizeGithubUrl(rawUrl) {
  if (typeof rawUrl !== "string") return `https://github.com/${GITHUB_USERNAME}`;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:" && (parsed.hostname === "github.com" || parsed.hostname.endsWith(".github.com"))) {
      return parsed.toString();
    }
  } catch {
    /* URL inválida: se usa el perfil por defecto */
  }
  return `https://github.com/${GITHUB_USERNAME}`;
}

function normalizeEvents(rawEvents) {
  if (!Array.isArray(rawEvents)) return [];

  return rawEvents.slice(0, 100).map((event) => {
    const repoName = event?.repo?.name || `${GITHUB_USERNAME}`;
    const payload = event?.payload || {};
    const commits = Array.isArray(payload.commits) ? payload.commits : [];
    const firstCommitMessage =
      typeof commits[0]?.message === "string"
        ? commits[0].message.split("\n")[0].trim()
        : "";

    return {
      id: String(event?.id || ""),
      type: String(event?.type || "Event"),
      repoName,
      repoUrl: sanitizeGithubUrl(`https://github.com/${repoName}`),
      createdAt: String(event?.created_at || ""),
      ref: typeof payload.ref === "string" ? payload.ref.replace(/^refs\/heads\//, "") : "",
      refType: typeof payload.ref_type === "string" ? payload.ref_type : "",
      action: typeof payload.action === "string" ? payload.action : "",
      commitCount: typeof payload.size === "number" ? payload.size : commits.length,
      commitMessage: firstCommitMessage,
      prTitle: typeof payload.pull_request?.title === "string" ? payload.pull_request.title : "",
      prNumber: typeof payload.pull_request?.number === "number" ? payload.pull_request.number : null,
      issueTitle: typeof payload.issue?.title === "string" ? payload.issue.title : "",
      issueNumber: typeof payload.issue?.number === "number" ? payload.issue.number : null,
    };
  });
}

function normalizeRepos(rawRepos) {
  if (!Array.isArray(rawRepos)) return [];

  return rawRepos.slice(0, 30).map((repo) => ({
    id: Number(repo?.id || 0),
    name: String(repo?.name || ""),
    fullName: String(repo?.full_name || ""),
    description: typeof repo?.description === "string" ? repo.description : "",
    url: sanitizeGithubUrl(repo?.html_url),
    language: typeof repo?.language === "string" ? repo.language : "",
    size: Number(repo?.size || 0),
    stars: Number(repo?.stargazers_count || 0),
    forks: Number(repo?.forks_count || 0),
    updatedAt: String(repo?.updated_at || repo?.pushed_at || ""),
    isFork: Boolean(repo?.fork),
  }));
}

async function fetchGithubJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "EmmanuelValderrama-Portfolio",
    },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    const error = new Error(`GitHub API responded with ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

async function loadGithubData(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && githubCache.data && now < githubCache.expiresAt) {
    return { ...githubCache.data, cached: true };
  }

  const base = `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}`;
  const [profileRaw, eventsRaw, reposRaw] = await Promise.all([
    fetchGithubJson(base),
    fetchGithubJson(`${base}/events/public?per_page=100`),
    fetchGithubJson(`${base}/repos?sort=updated&per_page=30`),
  ]);

  const payload = {
    username: GITHUB_USERNAME,
    profile: {
      url: sanitizeGithubUrl(profileRaw?.html_url),
      publicRepos: Number(profileRaw?.public_repos || 0),
      followers: Number(profileRaw?.followers || 0),
    },
    events: normalizeEvents(eventsRaw),
    repos: normalizeRepos(reposRaw),
    fetchedAt: new Date().toISOString(),
  };

  githubCache = {
    data: payload,
    expiresAt: now + GITHUB_CACHE_TTL_MS,
  };

  return { ...payload, cached: false };
}

const BLOCKED_PATHS = new Set([
  "/server.js",
  "/package.json",
  "/package-lock.json",
  "/bun.lock",
  "/walkthrough.md",
]);

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");

  if (
    BLOCKED_PATHS.has(req.path) ||
    req.path.startsWith("/scripts/") ||
    req.path === "/scripts"
  ) {
    return res.status(404).send("Not found");
  }
  next();
});

app.get("/api/github", async (req, res) => {
  const forceRefresh = req.query.refresh === "1";

  try {
    const data = await loadGithubData(forceRefresh);
    res.setHeader("Cache-Control", "public, max-age=60");
    return res.json(data);
  } catch (error) {
    if (githubCache.data) {
      return res.json({
        ...githubCache.data,
        cached: true,
        stale: true,
      });
    }
    return res.status(error?.status === 403 ? 429 : 502).json({
      error: "GitHub data temporarily unavailable",
      username: GITHUB_USERNAME,
      profileUrl: `https://github.com/${GITHUB_USERNAME}`,
    });
  }
});

function sanitizePlatziUrl(rawUrl) {
  if (typeof rawUrl !== "string") return PLATZI_PROFILE_URL;
  try {
    const parsed = new URL(rawUrl);
    if (
      parsed.protocol === "https:" &&
      (parsed.hostname === "platzi.com" || parsed.hostname.endsWith(".platzi.com"))
    ) {
      return parsed.toString();
    }
  } catch {
    /* URL inválida: se usa el perfil por defecto */
  }
  return PLATZI_PROFILE_URL;
}

function extractPlatziFromHtml(htmlText) {
  const scriptRegex = /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let certificates = null;
  let match;

  while ((match = scriptRegex.exec(htmlText)) !== null) {
    let data;
    try {
      data = JSON.parse(match[1]);
    } catch {
      continue;
    }

    if (data?.["@type"] !== "ProfilePage") continue;
    const credentials = data?.mainEntity?.hasCredential;
    if (!Array.isArray(credentials)) continue;

    const seenUrls = new Set();
    const parsed = [];

    for (const cred of credentials) {
      const name = String(cred?.name || "").trim();
      const rawUrl = String(cred?.url || "").trim();
      const date = String(cred?.dateCreated || "").trim();
      if (!name || !rawUrl || !date) continue;

      const url = sanitizePlatziUrl(rawUrl);
      if (seenUrls.has(url)) continue;
      seenUrls.add(url);

      parsed.push({
        name,
        url,
        date: date.slice(0, 10),
        year: date.slice(0, 4),
      });
    }

    parsed.sort((a, b) => {
      if (b.date !== a.date) return b.date.localeCompare(a.date);
      return b.name.localeCompare(a.name);
    });

    certificates = parsed;
    break;
  }

  if (!certificates || certificates.length === 0) {
    throw new Error("Platzi ProfilePage JSON-LD not found or empty");
  }

  const lpMatch = htmlText.match(
    /data-qa=["']profile-stat-learning-paths["'][^>]*>\s*<span[^>]*>(\d+)<\/span>/i
  );
  const learningPathsCount = lpMatch ? Number.parseInt(lpMatch[1], 10) : 0;

  return {
    source: PLATZI_PROFILE_URL,
    username: PLATZI_USERNAME,
    count: certificates.length,
    learning_paths_count: learningPathsCount,
    certificates,
    fetchedAt: new Date().toISOString(),
  };
}

async function loadPlatziFallback() {
  const raw = await fs.readFile(PLATZI_DATA_PATH, "utf-8");
  const parsed = JSON.parse(raw);
  return {
    ...parsed,
    certificates: Array.isArray(parsed?.certificates)
      ? parsed.certificates.map((c) => ({
          name: String(c?.name || ""),
          url: sanitizePlatziUrl(c?.url),
          date: String(c?.date || ""),
          year: String(c?.year || ""),
        }))
      : [],
    cached: true,
    fallback: true,
  };
}

async function loadPlatziData(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && platziCache.data && now < platziCache.expiresAt) {
    return { ...platziCache.data, cached: true };
  }

  const response = await fetch(PLATZI_PROFILE_URL, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
    },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Platzi responded with ${response.status}`);
  }

  const htmlText = await response.text();
  const payload = extractPlatziFromHtml(htmlText);

  platziCache = {
    data: payload,
    expiresAt: now + PLATZI_CACHE_TTL_MS,
  };

  return { ...payload, cached: false };
}

app.get("/api/platzi", async (req, res) => {
  const forceRefresh = req.query.refresh === "1";

  try {
    const data = await loadPlatziData(forceRefresh);
    res.setHeader("Cache-Control", "public, max-age=120");
    return res.json(data);
  } catch {
    if (platziCache.data) {
      return res.json({
        ...platziCache.data,
        cached: true,
        stale: true,
      });
    }
    try {
      const fallbackData = await loadPlatziFallback();
      return res.json(fallbackData);
    } catch {
      return res.status(502).json({
        error: "Platzi certificates temporarily unavailable",
        username: PLATZI_USERNAME,
        source: PLATZI_PROFILE_URL,
      });
    }
  }
});

app.use(express.static(__dirname, { dotfiles: "ignore" }));

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, HOST, () => {
  console.log(`Portfolio server running at http://${HOST}:${PORT}`);
  loadPlatziData(false).catch(() => {});
  setInterval(() => {
    loadPlatziData(true).catch(() => {});
  }, PLATZI_CACHE_TTL_MS).unref();
});
