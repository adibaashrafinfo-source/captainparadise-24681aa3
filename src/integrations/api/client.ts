// Browser client for the PHP + MySQL API (api/index.php). Mirrors the small subset of the
// former Supabase client the app uses: from().select/insert/update/upsert/delete with
// eq/neq/in/gt/gte/lt/lte/order/limit/single/maybeSingle, auth.*, storage.from().upload/getPublicUrl,
// functions.invoke. All access rules are enforced on the server.

const API = "/api/index.php";

type Json = any;
export type User = { id: string; email: string };
export type Session = { user: User };
type Result<T = any> = { data: T; error: { message: string } | null };

const HEADERS = { "Content-Type": "application/json", "X-Requested-With": "vs" };

async function post(route: string, body?: unknown): Promise<Result> {
  try {
    const res = await fetch(`${API}?r=${encodeURIComponent(route)}`, {
      method: "POST",
      credentials: "same-origin",
      headers: HEADERS,
      body: JSON.stringify(body ?? {}),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) return { data: null, error: { message: json.error || `Request failed (${res.status})` } };
    return { data: "data" in json ? json.data : json, error: null };
  } catch (e: any) {
    return { data: null, error: { message: e?.message || "Network error" } };
  }
}

type Filter = { col: string; op: string; val: Json };

class QueryBuilder implements PromiseLike<Result> {
  private req: {
    table: string;
    op: "select" | "insert" | "update" | "upsert" | "delete";
    select: string;
    filters: Filter[];
    order: { col: string; asc: boolean }[];
    limit?: number;
    single: "single" | "maybe" | null;
    data?: Json;
    onConflict?: string;
    returning: boolean;
  };

  constructor(table: string) {
    this.req = { table, op: "select", select: "*", filters: [], order: [], single: null, returning: false };
  }

  select(cols = "*") {
    if (this.req.op === "select") this.req.select = cols;
    else this.req.returning = true;
    return this;
  }
  insert(data: Json) { this.req.op = "insert"; this.req.data = data; return this; }
  update(data: Json) { this.req.op = "update"; this.req.data = data; return this; }
  upsert(data: Json, opts?: { onConflict?: string }) {
    this.req.op = "upsert";
    this.req.data = data;
    this.req.onConflict = opts?.onConflict ?? "id";
    return this;
  }
  delete() { this.req.op = "delete"; return this; }

  eq(col: string, val: Json) { this.req.filters.push({ col, op: "eq", val }); return this; }
  neq(col: string, val: Json) { this.req.filters.push({ col, op: "neq", val }); return this; }
  in(col: string, val: Json[]) { this.req.filters.push({ col, op: "in", val }); return this; }
  gt(col: string, val: Json) { this.req.filters.push({ col, op: "gt", val }); return this; }
  gte(col: string, val: Json) { this.req.filters.push({ col, op: "gte", val }); return this; }
  lt(col: string, val: Json) { this.req.filters.push({ col, op: "lt", val }); return this; }
  lte(col: string, val: Json) { this.req.filters.push({ col, op: "lte", val }); return this; }
  order(col: string, opts?: { ascending?: boolean }) { this.req.order.push({ col, asc: opts?.ascending !== false }); return this; }
  limit(n: number) { this.req.limit = n; return this; }
  single() { this.req.single = "single"; return this; }
  maybeSingle() { this.req.single = "maybe"; return this; }

  private async run(): Promise<Result> {
    const r = await post("query", this.req);
    if (r.error) return { data: null, error: r.error };
    const data = r.data;
    if (this.req.single === "single" && data == null) return { data: null, error: { message: "Row not found" } };
    return { data, error: null };
  }

  then<A = Result, B = never>(onOk?: ((v: Result) => A | PromiseLike<A>) | null, onErr?: ((e: any) => B | PromiseLike<B>) | null) {
    return this.run().then(onOk, onErr);
  }
}

type AuthEvent = "SIGNED_IN" | "SIGNED_OUT" | "PASSWORD_RECOVERY" | "INITIAL_SESSION";
type AuthListener = (event: AuthEvent, session: { user: { id: string; email: string } } | null) => void;
const listeners = new Set<AuthListener>();
const emit = (event: AuthEvent, session: any) => listeners.forEach((cb) => cb(event, session));

const auth = {
  async getSession(): Promise<Result<{ session: { user: { id: string; email: string } } | null }>> {
    try {
      const res = await fetch(`${API}?r=auth/me`, { credentials: "same-origin" });
      const json = await res.json();
      return { data: { session: json.user ? { user: json.user } : null }, error: null };
    } catch {
      return { data: { session: null }, error: null };
    }
  },
  async isAdmin(): Promise<boolean> {
    try {
      const res = await fetch(`${API}?r=auth/me`, { credentials: "same-origin" });
      const json = await res.json();
      return !!json.isAdmin;
    } catch {
      return false;
    }
  },
  onAuthStateChange(cb: AuthListener) {
    listeners.add(cb);
    return { data: { subscription: { unsubscribe: () => { listeners.delete(cb); } } } };
  },
  async signInWithPassword({ email, password }: { email: string; password: string }) {
    const r = await post("auth/login", { email, password });
    if (r.error) return { data: { user: null, session: null }, error: r.error };
    const session = { user: (r.data as any).user };
    emit("SIGNED_IN", session);
    return { data: { user: session.user, session }, error: null };
  },
  async signOut() {
    await post("auth/logout");
    emit("SIGNED_OUT", null);
    return { error: null };
  },
  async updateUser({ password }: { password: string }) {
    const r = await post("auth/password", { password });
    return { data: { user: null }, error: r.error };
  },
};

const storage = {
  from(_bucket: string) {
    return {
      async upload(path: string, file: File) {
        const form = new FormData();
        form.append("path", path);
        form.append("file", file);
        try {
          const res = await fetch(`${API}?r=upload`, { method: "POST", credentials: "same-origin", headers: { "X-Requested-With": "vs" }, body: form });
          const json = await res.json().catch(() => ({}));
          if (!res.ok) return { data: null, error: { message: json.error || "Upload failed" } };
          return { data: { path: json.path }, error: null };
        } catch (e: any) {
          return { data: null, error: { message: e?.message || "Upload failed" } };
        }
      },
      getPublicUrl(path: string) {
        return { data: { publicUrl: `/uploads/${path}` } };
      },
    };
  },
};

const functions = {
  async invoke(name: string, opts: { body?: Json } = {}) {
    const r = await post(name, opts.body);
    return { data: r.data, error: r.error };
  },
};

/** Same name as the old client so existing imports keep working. */
export const supabase = {
  from: (table: string) => new QueryBuilder(table),
  auth,
  storage,
  functions,
};
