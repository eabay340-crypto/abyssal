import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ADMIN_PASSWORD,
  ADMIN_SESSION_KEY,
  deleteSubmission,
  fetchInbox,
  markSubmissionRead,
  type Submission,
} from "../lib/inbox";
import { Seo } from "../seo/Seo";
import { ADMIN_SEO } from "../seo/site";

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem(ADMIN_SESSION_KEY) === "1",
  );
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [items, setItems] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Submission | null>(null);

  const refresh = async () => {
    setLoading(true);
    try {
      const list = await fetchInbox();
      setItems(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authed) void refresh();
  }, [authed]);

  const onLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      setAuthed(true);
      setError("");
      setPassword("");
    } else {
      setError("Şifre hatalı.");
    }
  };

  const onLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAuthed(false);
    setSelected(null);
  };

  const onOpen = async (item: Submission) => {
    setSelected(item);
    if (!item.read) {
      await markSubmissionRead(item.id);
      setItems((prev) =>
        prev.map((s) => (s.id === item.id ? { ...s, read: true } : s)),
      );
      setSelected({ ...item, read: true });
    }
  };

  const onDelete = async (id: string) => {
    await deleteSubmission(id);
    setItems((prev) => prev.filter((s) => s.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  if (!authed) {
    return (
      <div className="admin-shell">
        <Seo
          title={ADMIN_SEO.title}
          description={ADMIN_SEO.description}
          path="/admin"
          noindex
        />
        <div className="admin-login">
          <p className="admin-kicker">Abyssal</p>
          <h1>Admin</h1>
          <p className="admin-lead">
            Form mesajlarını görüntülemek için giriş yapın.
          </p>
          <form onSubmit={onLogin} className="admin-login-form">
            <label htmlFor="admin-pass">Şifre</label>
            <input
              id="admin-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            {error && <p className="admin-error">{error}</p>}
            <button type="submit" className="btn-primary">
              Giriş
            </button>
          </form>
          <Link to="/" className="admin-back">
            ← Siteye dön
          </Link>
        </div>
      </div>
    );
  }

  const unread = items.filter((i) => !i.read).length;

  return (
    <div className="admin-shell admin-app">
      <Seo
        title={ADMIN_SEO.title}
        description={ADMIN_SEO.description}
        path="/admin"
        noindex
      />
      <header className="admin-top">
        <div>
          <p className="admin-kicker">Abyssal</p>
          <h1>Gelen kutusu</h1>
          <p className="admin-meta">
            {items.length} mesaj
            {unread > 0 ? ` · ${unread} okunmamış` : ""}
          </p>
        </div>
        <div className="admin-actions">
          <button type="button" className="btn-ghost" onClick={() => void refresh()}>
            Yenile
          </button>
          <Link to="/" className="btn-ghost">
            Site
          </Link>
          <button type="button" className="btn-primary" onClick={onLogout}>
            Çıkış
          </button>
        </div>
      </header>

      {loading && items.length === 0 ? (
        <p className="admin-empty">Yükleniyor…</p>
      ) : items.length === 0 ? (
        <p className="admin-empty">
          Henüz mesaj yok. Abyssal veya demo sitelerindeki formlardan gelen
          gönderiler burada listelenir.
        </p>
      ) : (
        <div className="admin-layout">
          <ul className="admin-list">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`admin-row${!item.read ? " unread" : ""}${
                    selected?.id === item.id ? " active" : ""
                  }`}
                  onClick={() => void onOpen(item)}
                >
                  <span className="admin-row-top">
                    <span className="admin-source">{item.source}</span>
                    <span className="admin-date">{formatDate(item.createdAt)}</span>
                  </span>
                  <strong>{item.name}</strong>
                  <span className="admin-preview">{item.message}</span>
                </button>
              </li>
            ))}
          </ul>

          <section className="admin-detail" aria-live="polite">
            {selected ? (
              <>
                <div className="admin-detail-head">
                  <span className="admin-source">{selected.source}</span>
                  <span className="admin-date">
                    {formatDate(selected.createdAt)}
                  </span>
                </div>
                <h2>{selected.name}</h2>
                <a className="admin-email" href={`mailto:${selected.email}`}>
                  {selected.email}
                </a>
                <p className="admin-message">{selected.message}</p>
                <button
                  type="button"
                  className="btn-ghost admin-delete"
                  onClick={() => void onDelete(selected.id)}
                >
                  Sil
                </button>
              </>
            ) : (
              <p className="admin-empty">Bir mesaj seçin.</p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
