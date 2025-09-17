import { http } from "./http";

export type LoginInput = { email: string; password: string };
export type RegisterInput = {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
};

export async function login(input: LoginInput) {
  const { data } = await http.post("/login", input);
  return data as {
    token: string;
    user: { id: string; name: string; email: string };
  };
}

export async function register(input: RegisterInput) {
  const { data } = await http.post("/register", input);
  return data as {
    token: string;
    user: { id: string; name: string; email: string };
  };
}

export async function getMe() {
  const { data } = await http.get("/auth/me");
  return data as { id: string; name: string; email: string };
}

export type ArticleQuery = {
  keyword?: string;
  category?: string;
  source?: string;
  date?: string;
  page?: number;
  per_page?: number;
};

export type Article = {
  id: string;
  title: string;
  url: string;
  image?: string;
  author?: {
    name: string;
  };
  source?: {
    name: string;
  };
  category?: {
    name: string;
  };
  published_at: string;
  content?: string;
};

export type PagedArticles = {
  data: Article[];
  total: number;
  current_page: number;
  per_page: number;
};

export async function getArticles(params: ArticleQuery) {
  const { data } = await http.get("/articles", { params });
  return data as PagedArticles;
}

export async function getArticlesPage({
  pageParam = 1,
  query,
}: {
  pageParam?: number;
  query: ArticleQuery;
}) {
  const data = await getArticles({
    ...query,
    page: pageParam,
    per_page: query.per_page ?? 12,
  });
  return data;
}

export type NameIdPair = {
  id: string;
  name: string;
};

export type Preferences = {
  sources: NameIdPair[];
  categories: NameIdPair[];
  authors: NameIdPair[];
};

export type PreferencesInput = {
  sources: string[];
  categories: string[];
  authors: string[];
};

export async function getPreferences() {
  const { data } = await http.get("/preferences");
  return data as PreferencesInput;
}

export async function updatePreferences(prefs: PreferencesInput) {
  const { data } = await http.put("/preferences", prefs);
  return data;
}

export async function getCategories() {
  const { data } = await http.get("/categories");
  return data as NameIdPair[];
}

export async function getSources() {
  const { data } = await http.get("/sources");
  return data as NameIdPair[];
}

export async function getAuthors() {
  const { data } = await http.get("/authors");
  return data as NameIdPair[];
}
