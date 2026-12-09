// Contact form rules, shared by the browser (instant feedback) and the server
// action (which never trusts the browser).

export const FIELDS = ["name", "email", "phone", "subject", "message"] as const;
export type Field = (typeof FIELDS)[number];
export type Values = Record<Field, string>;
export type Errors = Partial<Record<Field, string>>;

export const MAX: Record<Field, number> = { name: 100, email: 200, phone: 40, subject: 150, message: 5000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+()\d][\d\s()+.\-]{5,}$/;

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.email.trim()) e.email = "Enter your email address.";
  else if (!EMAIL.test(v.email.trim())) e.email = "Enter a valid email address, like name@example.com.";
  if (v.phone.trim() && !PHONE.test(v.phone.trim())) e.phone = "Enter a valid phone number, or leave it blank.";
  if (!v.subject.trim()) e.subject = "Enter a subject.";
  if (!v.message.trim()) e.message = "Write your message.";
  else if (v.message.trim().length < 10) e.message = "Please write at least a short sentence so we can help.";
  for (const f of FIELDS) if (v[f].length > MAX[f]) e[f] = `Keep this under ${MAX[f]} characters.`;
  return e;
}

export type FormState = {
  status: "idle" | "success" | "error" | "unconfigured";
  errors: Errors;
  values: Values;
  message?: string;
};

export const emptyValues: Values = { name: "", email: "", phone: "", subject: "", message: "" };
export const initialState: FormState = { status: "idle", errors: {}, values: emptyValues };
