import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const GITHUB_USERNAME = "EmmanuelValderrama";
const GITHUB_CACHE_TTL_MS = 10 * 60 * 1000;

let githubCache = {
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
]);

app.use((req, res, next) => {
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

app.use(express.static(__dirname, { dotfiles: "ignore" }));

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, HOST, () => {
  console.log(`Portfolio server running at http://${HOST}:${PORT}`);
});
