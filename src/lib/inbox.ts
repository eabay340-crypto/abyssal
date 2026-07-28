export type Submission = {
  id: string;
  source: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
};

const STORAGE_KEY = "abyssal_inbox_v1";

export function loadLocalSubmissions(): Submission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Submission[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalSubmissions(items: Submission[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function upsertLocalSubmission(item: Submission): void {
  const items = loadLocalSubmissions().filter((s) => s.id !== item.id);
  items.unshift(item);
  saveLocalSubmissions(items);
}

export function createSubmission(
  partial: Omit<Submission, "id" | "createdAt" | "read">,
): Submission {
  return {
    ...partial,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    read: false,
  };
}

export function getInboxUrl(): string {
  return (
    import.meta.env.VITE_INBOX_URL?.replace(/\/$/, "") ||
    (typeof window !== "undefined"
      ? `${window.location.origin}/api/submissions`
      : "/api/submissions")
  );
}

export async function submitToInbox(
  input: Omit<Submission, "id" | "createdAt" | "read">,
): Promise<Submission> {
  const submission = createSubmission(input);
  upsertLocalSubmission(submission);

  try {
    const res = await fetch(getInboxUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    });
    if (res.ok) {
      const data = (await res.json()) as { submission?: Submission };
      if (data.submission) {
        upsertLocalSubmission(data.submission);
        return data.submission;
      }
    }
  } catch {
    // Yerel kayıt yeterli (API yoksa veya CORS engeli)
  }

  return submission;
}

export async function fetchInbox(): Promise<Submission[]> {
  try {
    const res = await fetch(getInboxUrl());
    if (res.ok) {
      const data = (await res.json()) as { submissions?: Submission[] };
      if (Array.isArray(data.submissions)) {
        saveLocalSubmissions(data.submissions);
        return data.submissions;
      }
    }
  } catch {
    // fallback
  }
  return loadLocalSubmissions();
}

export async function deleteSubmission(id: string): Promise<void> {
  const next = loadLocalSubmissions().filter((s) => s.id !== id);
  saveLocalSubmissions(next);

  try {
    await fetch(`${getInboxUrl()}?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  } catch {
    // ignore
  }
}

export async function markSubmissionRead(id: string): Promise<void> {
  const items = loadLocalSubmissions().map((s) =>
    s.id === id ? { ...s, read: true } : s,
  );
  saveLocalSubmissions(items);

  try {
    await fetch(getInboxUrl(), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read: true }),
    });
  } catch {
    // ignore
  }
}

export const ADMIN_PASSWORD = "abyssal";
export const ADMIN_SESSION_KEY = "abyssal_admin_ok";
