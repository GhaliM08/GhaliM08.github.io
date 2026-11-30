export const USERNAME = "GhaliM08";

const GITHUB_API = "https://api.github.com";
const POSTS_API = "https://jsonplaceholder.typicode.com/posts";

export class ApiError extends Error {
  constructor(kind, message) {
    super(message);
    this.name = "ApiError";
    this.kind = kind; 
  }
}

async function getJson(url) {
  let response;
  try {
    response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
    });
  } catch (networkError) {
    throw new ApiError("network", "تعذّر الوصول للشبكة");
  }

  if (!response.ok) {
    const remaining = response.headers.get("x-ratelimit-remaining");
    if ((response.status === 403 || response.status === 429) && remaining === "0") {
      throw new ApiError("rate-limit", "وصلت للحد المسموح من الطلبات");
    }
    if (response.status === 404) {
      throw new ApiError("not-found", "الحساب غير موجود");
    }
    throw new ApiError("unknown", `الرد جاء بخطأ ${response.status}`);
  }

  return response.json();
}

export function fetchUser() {
  return getJson(`${GITHUB_API}/users/${USERNAME}`);
}

export function fetchRepos() {
  return getJson(`${GITHUB_API}/users/${USERNAME}/repos?per_page=100&sort=updated`);
}

export async function postMessage(data) {
  let response;
  try {
    response = await fetch(POSTS_API, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify(data),
    });
  } catch (networkError) {
    throw new ApiError("network", "تعذّر الوصول للشبكة");
  }

  if (!response.ok) {
    throw new ApiError("unknown", `الرد جاء بخطأ ${response.status}`);
  }
  return response.json();
}