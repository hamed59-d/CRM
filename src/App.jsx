import React, { useEffect, useMemo, useState } from "react";
import {
  ShieldCheck,
  Users,
  UserRoundPlus,
  LayoutDashboard,
  Eye,
  Pencil,
  Trash2,
  Search,
  Mail,
  Activity,
  BadgeCheck,
  Lock,
  Sparkles,
  ArrowLeft,
  Plus,
  Filter,
  Briefcase,
  LogOut,
  KeyRound,
  UserCircle2,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const API_BASE = "http://localhost/techno-crm-api";

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

const roleStyles = {
  User: {
    badge: "bg-cyan-400/10 text-cyan-300 border border-cyan-400/20",
    panel:
      "border-cyan-400/15 bg-gradient-to-br from-cyan-500/10 via-slate-950/70 to-slate-950/80",
    button:
      "bg-cyan-400/90 text-slate-950 hover:bg-cyan-300 shadow-lg shadow-cyan-500/20",
    soft: "bg-cyan-400/10 text-cyan-200",
    icon: "text-cyan-300",
  },
  Supervisor: {
    badge:
      "bg-fuchsia-400/10 text-fuchsia-300 border border-fuchsia-400/20",
    panel:
      "border-fuchsia-400/15 bg-gradient-to-br from-fuchsia-500/10 via-slate-950/70 to-slate-950/80",
    button:
      "bg-fuchsia-400/90 text-slate-950 hover:bg-fuchsia-300 shadow-lg shadow-fuchsia-500/20",
    soft: "bg-fuchsia-400/10 text-fuchsia-200",
    icon: "text-fuchsia-300",
  },
  Admin: {
    badge: "bg-blue-400/10 text-blue-300 border border-blue-400/20",
    panel:
      "border-blue-400/15 bg-gradient-to-br from-blue-500/10 via-slate-950/70 to-slate-950/80",
    button:
      "bg-blue-400/90 text-slate-950 hover:bg-blue-300 shadow-lg shadow-blue-500/20",
    soft: "bg-blue-400/10 text-blue-200",
    icon: "text-blue-300",
  },
};

const emptyProspectForm = {
  nom: "",
  prenom: "",
  telephone: "",
  adresse_complete: "",
  code_postal: "",
  ville: "",
  date_installation: "",
  entreprise_installatrice: "",
  derniere_date_maintenance: "",
  date_rendez_vous: "",
  commentaire: "",
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function TechGrid() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_15%_20%,rgba(34,211,238,0.10),transparent_20%),radial-gradient(circle_at_82%_22%,rgba(217,70,239,0.10),transparent_18%),radial-gradient(circle_at_50%_100%,rgba(59,130,246,0.10),transparent_20%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(34,211,238,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.05)_1px,transparent_1px)] bg-[size:42px_42px]" />
    </>
  );
}

function fullName(user) {
  return `${user.prenom || ""} ${user.nom || ""}`.trim() || "—";
}

function roleToScreen(role) {
  const value = String(role || "").toLowerCase();
  if (value === "admin") return "admin";
  if (value === "supervisor") return "supervisor";
  return "user";
}

function normalizeUser(row) {
  return {
    id: Number(row.id),
    nom: row.nom ?? "",
    prenom: row.prenom ?? "",
    role: row.role ?? "User",
    email: row.email ?? "",
    actif: Number(row.actif ?? 1),
    activity: row.activity ?? "",
    created_at: row.created_at ?? "",
  };
}

async function readJsonResponse(response) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(text || "Invalid JSON response from server");
  }
}

async function apiGet(endpoint) {
  const response = await fetch(`${API_BASE}/${endpoint}`);
  const data = await readJsonResponse(response);
  if (!response.ok || data.success === false) {
    throw new Error(data.message || `Request failed for ${endpoint}`);
  }
  return data;
}

async function apiPost(endpoint, payload) {
  const response = await fetch(`${API_BASE}/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await readJsonResponse(response);
  if (!response.ok || data.success === false) {
    throw new Error(data.message || `Request failed for ${endpoint}`);
  }
  return data;
}

function TopBar({ currentUser, onLogout }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 shadow-lg shadow-cyan-500/10">
            <LayoutDashboard className="h-5 w-5 text-cyan-300" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-cyan-300/80">
              Techno CRM
            </p>
            <h1 className="text-sm font-semibold text-white sm:text-base">
              {currentUser ? `${currentUser.role} workspace` : "Login"}
            </h1>
          </div>
        </div>

        {currentUser ? (
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
              <span className="text-slate-400">Connected as:</span>
              <span className="ml-2 font-semibold text-white">
                {fullName(currentUser)}
              </span>
              <span className="ml-2 rounded-full border border-white/10 px-2 py-0.5 text-xs text-cyan-200">
                {currentUser.role}
              </span>
            </div>
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
}

function GlassPanel({ children, className = "" }) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/10 bg-slate-950/55 p-6 shadow-2xl backdrop-blur-xl",
        className
      )}
    >
      {children}
    </div>
  );
}

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="mb-8">
      <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
        {title}
      </h2>
      {desc ? (
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
          {desc}
        </p>
      ) : null}
    </div>
  );
}

function StatCard({ icon: Icon, title, value, sub, accent = "cyan" }) {
  const accents = {
    cyan: "from-cyan-500/20 to-cyan-400/5 border-cyan-400/15 text-cyan-300",
    fuchsia:
      "from-fuchsia-500/20 to-fuchsia-400/5 border-fuchsia-400/15 text-fuchsia-300",
    blue: "from-blue-500/20 to-blue-400/5 border-blue-400/15 text-blue-300",
    emerald:
      "from-emerald-500/20 to-emerald-400/5 border-emerald-400/15 text-emerald-300",
  };

  return (
    <div
      className={cn(
        "rounded-3xl border bg-gradient-to-br p-5 backdrop-blur-xl",
        accents[accent]
      )}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="rounded-2xl bg-white/5 p-3">
          <Icon className="h-5 w-5" />
        </div>
        <Sparkles className="h-4 w-4 text-white/35" />
      </div>
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-2 text-3xl font-black text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{sub}</p>
    </div>
  );
}

function MiniMetric({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-xl font-bold text-white">{value}</p>
    </div>
  );
}

function Field({ label, value, onChange, placeholder = "", type = "text" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/30"
      />
    </label>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/30"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-slate-950 text-white">
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

function UserStatusBadge({ actif }) {
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold border",
        actif === 1
          ? "bg-emerald-400/10 text-emerald-300 border-emerald-400/15"
          : "bg-rose-400/10 text-rose-300 border-rose-400/15"
      )}
    >
      {actif === 1 ? "Active" : "Inactive"}
    </span>
  );
}

function ProspectStatusBadge({ status }) {
  const map = {
    New: "bg-cyan-400/10 text-cyan-300 border border-cyan-400/15",
    Qualified:
      "bg-emerald-400/10 text-emerald-300 border border-emerald-400/15",
    "Follow-up":
      "bg-amber-400/10 text-amber-300 border border-amber-400/15",
  };

  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold",
        map[status] || "bg-white/10 text-slate-300 border border-white/10"
      )}
    >
      {status}
    </span>
  );
}

function WorkspaceHeader({ title, subtitle, icon: Icon, onBack, role }) {
  return (
    <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-4">
        <button
          onClick={onBack}
          className="mt-1 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <Icon
              className={cn(
                "h-7 w-7",
                roleStyles[role]?.icon || "text-cyan-300"
              )}
            />
          </div>
          <div>
            <div
              className={cn(
                "inline-flex rounded-full px-3 py-1 text-xs font-semibold",
                roleStyles[role]?.badge
              )}
            >
              {role} workspace
            </div>
            <h2 className="mt-3 text-3xl font-black text-white">{title}</h2>
            <p className="mt-2 max-w-2xl text-slate-300">{subtitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoginScreen({ onLogin, loading, loginError }) {
  const [email, setEmail] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    await onLogin(email);
  }

  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.28 }}
      className="relative z-10 mx-auto flex min-h-[calc(100vh-84px)] max-w-7xl items-center px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="grid w-full gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative overflow-hidden rounded-[32px] border border-cyan-400/10 bg-slate-950/55 p-8 shadow-2xl backdrop-blur-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(217,70,239,0.14),transparent_24%)]" />
          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/15 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
              <Sparkles className="h-4 w-4" />
              Login portal
            </div>

            <h2 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl xl:text-6xl">
              Sign in and get redirected to your
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">
                {" "}role workspace
              </span>
            </h2>

            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              The page now works like a real entry point: the app reads the user
              from the MySQL users table, detects the role, then opens the
              corresponding workspace automatically.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <StatCard
                icon={UserRoundPlus}
                title="User"
                value="Lead"
                sub="Prospect entry"
                accent="cyan"
              />
              <StatCard
                icon={Eye}
                title="Supervisor"
                value="Review"
                sub="Controlled updates"
                accent="fuchsia"
              />
              <StatCard
                icon={ShieldCheck}
                title="Admin"
                value="CRUD"
                sub="Full governance"
                accent="blue"
              />
            </div>
          </div>
        </div>

        <GlassPanel className="border-white/10 self-center">
          <SectionTitle
            eyebrow="Authentication"
            title="Login"
            desc="With the current database structure, this version uses the email stored in the users table and redirects according to the role found for that account."
          />

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field
              label="Email"
              value={email}
              onChange={setEmail}
              placeholder="sameh@test.com"
              type="email"
            />

            {loginError ? (
              <div className="rounded-2xl border border-rose-400/15 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                {loginError}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              <KeyRound className="h-4 w-4" />
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
            The login endpoint reads the role directly from MySQL, so there is no
            more fake front-page role switcher.
          </div>
        </GlassPanel>
      </div>
    </motion.main>
  );
}

function UserScreen({ currentUser, onBack, prospects, setProspects }) {
  const [form, setForm] = useState(emptyProspectForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function addProspect(e) {
    e.preventDefault();
    if (!form.nom || !form.prenom) return;

    try {
      setSubmitting(true);
      const data = await apiPost("add_prospect.php", {
        ...form,
        user_id: currentUser.id,
      });

      setProspects((prev) => [
        { id: data.id, ...form, status: "New" },
        ...prev,
      ]);
      setForm(emptyProspectForm);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2200);
    } catch (error) {
      alert(error.message || "Erreur lors de l'enregistrement du prospect");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25 }}
      className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <WorkspaceHeader
        onBack={onBack}
        title="User prospect form"
        subtitle="A streamlined interface for rapid prospect creation with a clean workflow and no exposure to admin-only controls."
        icon={UserRoundPlus}
        role="User"
      />

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <GlassPanel className="border-cyan-400/10">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/75">
                Prospect entry
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white">
                Create a new lead
              </h3>
            </div>
            <div className="rounded-2xl bg-cyan-400/10 p-3">
              <UserCircle2 className="h-5 w-5 text-cyan-300" />
            </div>
          </div>

          <form onSubmit={addProspect} className="grid gap-4 md:grid-cols-2">
            <Field
              label="Nom *"
              value={form.nom}
              onChange={(v) => updateField("nom", v)}
              placeholder="Ben Ghars"
            />
            <Field
              label="Prénom *"
              value={form.prenom}
              onChange={(v) => updateField("prenom", v)}
              placeholder="Sameh"
            />
            <Field
              label="Téléphone"
              value={form.telephone}
              onChange={(v) => updateField("telephone", v)}
              placeholder="+216 xx xxx xxx"
            />
            <Field
              label="Ville"
              value={form.ville}
              onChange={(v) => updateField("ville", v)}
              placeholder="Tunis"
            />
            <Field
              label="Adresse complète"
              value={form.adresse_complete}
              onChange={(v) => updateField("adresse_complete", v)}
              placeholder="12 Rue de la République"
            />
            <Field
              label="Code postal"
              value={form.code_postal}
              onChange={(v) => updateField("code_postal", v)}
              placeholder="1000"
            />
            <Field
              label="Entreprise installatrice"
              value={form.entreprise_installatrice}
              onChange={(v) => updateField("entreprise_installatrice", v)}
              placeholder="Techno Install"
            />
            <Field
              label="Date d'installation"
              value={form.date_installation}
              onChange={(v) => updateField("date_installation", v)}
              type="date"
            />
            <Field
              label="Dernière date de maintenance"
              value={form.derniere_date_maintenance}
              onChange={(v) => updateField("derniere_date_maintenance", v)}
              type="date"
            />
            <Field
              label="Date de rendez-vous"
              value={form.date_rendez_vous}
              onChange={(v) => updateField("date_rendez_vous", v)}
              type="date"
            />
            <div className="md:col-span-2">
              <Field
                label="Commentaire"
                value={form.commentaire}
                onChange={(v) => updateField("commentaire", v)}
                placeholder="Notes complémentaires..."
              />
            </div>

            <div className="md:col-span-2 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                <Plus className="h-4 w-4" />
                {submitting ? "Submitting..." : "Submit prospect"}
              </button>

              <button
                type="button"
                onClick={() => setForm(emptyProspectForm)}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Reset
              </button>

              {submitted ? (
                <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
                  Prospect added successfully
                </div>
              ) : null}
            </div>
          </form>
        </GlassPanel>

        <div className="grid gap-6">
          <GlassPanel className="border-cyan-400/10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/75">
                  Connected account
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  My user profile
                </h3>
              </div>
              <Lock className="h-5 w-5 text-cyan-300" />
            </div>

            <div className="space-y-3">
              <InfoRow label="Nom" value={currentUser.nom} />
              <InfoRow label="Prénom" value={currentUser.prenom} />
              <InfoRow label="Email" value={currentUser.email} />
              <InfoRow label="Role" value={currentUser.role} />
              <InfoRow label="Activity" value={currentUser.activity || "—"} />
            </div>
          </GlassPanel>

          <GlassPanel className="border-cyan-400/10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/75">
                  Recent prospects
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  Last submissions
                </h3>
              </div>
              <Activity className="h-5 w-5 text-cyan-300" />
            </div>

            <div className="space-y-3">
              {prospects.length === 0 ? (
                <div className="rounded-2xl border border-white/8 bg-white/5 p-4 text-sm text-slate-400">
                  No prospect submitted in this session yet.
                </div>
              ) : (
                prospects.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-white/8 bg-white/5 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-white">
                          {p.prenom} {p.nom}
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          {p.telephone || "—"} · {p.ville || "—"}
                        </p>
                      </div>
                      <ProspectStatusBadge status={p.status} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </GlassPanel>
        </div>
      </div>
    </motion.main>
  );
}

function SupervisorScreen({ currentUser, onBack, users, refreshUsers }) {
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({
    nom: "",
    prenom: "",
    email: "",
    activity: "",
  });
  const [saving, setSaving] = useState(false);

  const filteredUsers = useMemo(() => {
    const q = search.toLowerCase();
    return users.filter((u) =>
      [u.nom, u.prenom, u.email, u.role, u.activity]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [users, search]);

  function startEdit(user) {
    setEditingId(user.id);
    setDraft({
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      activity: user.activity,
    });
  }

  async function saveEdit(user) {
    try {
      setSaving(true);
      await apiPost("update_user.php", {
        id: user.id,
        nom: draft.nom,
        prenom: draft.prenom,
        email: draft.email,
        role: user.role,
        actif: user.actif,
        activity: draft.activity,
      });
      await refreshUsers();
      setEditingId(null);
    } catch (error) {
      alert(error.message || "Unable to update user");
    } finally {
      setSaving(false);
    }
  }

  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25 }}
      className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <WorkspaceHeader
        onBack={onBack}
        title="Supervisor review panel"
        subtitle="Consult and update user information in a controlled environment without create/delete administration rights."
        icon={Eye}
        role="Supervisor"
      />

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="grid gap-6">
          <GlassPanel className="border-fuchsia-400/10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-fuchsia-300/75">
                  Search & filter
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  Review users
                </h3>
              </div>
              <Filter className="h-5 w-5 text-fuchsia-300" />
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by nom, prenom, email, role or activity"
                className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-400/30"
              />
            </div>

            <div className="mt-5 grid gap-3">
              <MiniMetric label="Visible users" value={filteredUsers.length} />
              <MiniMetric
                label="Editable fields"
                value="Nom / Prénom / Email / Activity"
              />
              <MiniMetric label="Deletion rights" value="Restricted" />
            </div>
          </GlassPanel>

          <GlassPanel className="border-fuchsia-400/10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-fuchsia-300/75">
                  Connected supervisor
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  My access scope
                </h3>
              </div>
              <ShieldCheck className="h-5 w-5 text-fuchsia-300" />
            </div>

            <div className="space-y-3">
              <InfoRow label="Nom complet" value={fullName(currentUser)} />
              <InfoRow label="Email" value={currentUser.email} />
              <InfoRow label="Role" value={currentUser.role} />
              <InfoRow label="Activity" value={currentUser.activity || "—"} />
            </div>
          </GlassPanel>
        </div>

        <GlassPanel className="border-fuchsia-400/10">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-fuchsia-300/75">
                User table
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">
                Controlled edit mode
              </h3>
            </div>
            <Users className="h-5 w-5 text-fuchsia-300" />
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-white/5">
                  <tr className="text-left text-xs uppercase tracking-[0.2em] text-slate-400">
                    <th className="px-5 py-4">User</th>
                    <th className="px-5 py-4">Role</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Activity</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr
                      key={u.id}
                      className="border-t border-white/8 text-sm text-slate-300"
                    >
                      <td className="px-5 py-4">
                        {editingId === u.id ? (
                          <div className="grid gap-2">
                            <input
                              value={draft.nom}
                              onChange={(e) =>
                                setDraft((p) => ({ ...p, nom: e.target.value }))
                              }
                              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                              placeholder="Nom"
                            />
                            <input
                              value={draft.prenom}
                              onChange={(e) =>
                                setDraft((p) => ({ ...p, prenom: e.target.value }))
                              }
                              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                              placeholder="Prénom"
                            />
                            <input
                              value={draft.email}
                              onChange={(e) =>
                                setDraft((p) => ({ ...p, email: e.target.value }))
                              }
                              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                              placeholder="Email"
                            />
                          </div>
                        ) : (
                          <div>
                            <p className="font-semibold text-white">{fullName(u)}</p>
                            <p className="mt-1 text-slate-400">{u.email}</p>
                            <p className="mt-1 text-slate-500">{u.created_at || "—"}</p>
                          </div>
                        )}
                      </td>

                      <td className="px-5 py-4">{u.role}</td>
                      <td className="px-5 py-4">
                        <UserStatusBadge actif={u.actif} />
                      </td>
                      <td className="px-5 py-4">
                        {editingId === u.id ? (
                          <input
                            value={draft.activity}
                            onChange={(e) =>
                              setDraft((p) => ({ ...p, activity: e.target.value }))
                            }
                            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                            placeholder="Activity"
                          />
                        ) : (
                          <span className="text-slate-400">{u.activity || "—"}</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        {editingId === u.id ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => saveEdit(u)}
                              disabled={saving}
                              className="rounded-xl bg-fuchsia-400 px-3 py-2 text-xs font-bold text-slate-950 transition hover:bg-fuchsia-300"
                            >
                              {saving ? "Saving..." : "Save"}
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEdit(u)}
                            className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-2 text-xs font-semibold text-fuchsia-200 transition hover:bg-fuchsia-400/15"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </GlassPanel>
      </div>
    </motion.main>
  );
}

function AdminScreen({
  currentUser,
  onBack,
  users,
  refreshUsers,
  prospects,
}) {
  const [search, setSearch] = useState("");
  const [newUser, setNewUser] = useState({
    nom: "",
    prenom: "",
    email: "",
    role: "User",
    activity: "",
    actif: 1,
  });
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    nom: "",
    prenom: "",
    email: "",
    role: "User",
    activity: "",
    actif: 1,
  });
  const [saving, setSaving] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const filteredUsers = useMemo(() => {
    const q = search.toLowerCase();
    return users.filter((u) =>
      [u.nom, u.prenom, u.email, u.role, u.activity]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [users, search]);

  async function addUser(e) {
    e.preventDefault();
    if (!newUser.nom || !newUser.prenom || !newUser.email) return;

    try {
      setCreating(true);
      await apiPost("add_user.php", newUser);
      await refreshUsers();
      setNewUser({
        nom: "",
        prenom: "",
        email: "",
        role: "User",
        activity: "",
        actif: 1,
      });
    } catch (error) {
      alert(error.message || "Unable to create user");
    } finally {
      setCreating(false);
    }
  }

  function startEdit(user) {
    setEditingId(user.id);
    setEditDraft({
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      role: user.role,
      activity: user.activity,
      actif: user.actif,
    });
  }

  async function saveEdit(id) {
    try {
      setSaving(true);
      await apiPost("update_user.php", {
        id,
        ...editDraft,
      });
      await refreshUsers();
      setEditingId(null);
    } catch (error) {
      alert(error.message || "Unable to update user");
    } finally {
      setSaving(false);
    }
  }

  async function deleteUser(id) {
    const confirmed = window.confirm("Delete this user?");
    if (!confirmed) return;

    try {
      setDeletingId(id);
      await apiPost("delete_user.php", { id });
      await refreshUsers();
      if (editingId === id) {
        setEditingId(null);
      }
    } catch (error) {
      alert(error.message || "Unable to delete user");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25 }}
      className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <WorkspaceHeader
        onBack={onBack}
        title="Admin control tower"
        subtitle="Full control over users, roles and operational governance, now connected to MySQL for create, update and delete actions."
        icon={ShieldCheck}
        role="Admin"
      />

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="grid gap-6">
          <GlassPanel className="border-blue-400/10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-blue-300/75">
                  Quick metrics
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  Governance snapshot
                </h3>
              </div>
              <Briefcase className="h-5 w-5 text-blue-300" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <MiniMetric label="Total users" value={users.length} />
              <MiniMetric
                label="Admins"
                value={users.filter((u) => u.role === "Admin").length}
              />
              <MiniMetric
                label="Supervisors"
                value={users.filter((u) => u.role === "Supervisor").length}
              />
              <MiniMetric label="Prospects (session)" value={prospects.length} />
            </div>
          </GlassPanel>

          <GlassPanel className="border-blue-400/10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-blue-300/75">
                  User creation
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  Add new account
                </h3>
              </div>
              <UserRoundPlus className="h-5 w-5 text-blue-300" />
            </div>

            <form onSubmit={addUser} className="grid gap-4 md:grid-cols-2">
              <Field
                label="Nom *"
                value={newUser.nom}
                onChange={(v) => setNewUser((p) => ({ ...p, nom: v }))}
                placeholder="Ben Ghars"
              />
              <Field
                label="Prénom *"
                value={newUser.prenom}
                onChange={(v) => setNewUser((p) => ({ ...p, prenom: v }))}
                placeholder="Sameh"
              />
              <Field
                label="Email *"
                value={newUser.email}
                onChange={(v) => setNewUser((p) => ({ ...p, email: v }))}
                placeholder="name@technocrm.com"
                type="email"
              />
              <Field
                label="Activity"
                value={newUser.activity}
                onChange={(v) => setNewUser((p) => ({ ...p, activity: v }))}
                placeholder="First test user"
              />
              <SelectField
                label="Role"
                value={newUser.role}
                onChange={(v) => setNewUser((p) => ({ ...p, role: v }))}
                options={["User", "Supervisor", "Admin"]}
              />
              <SelectField
                label="Actif"
                value={String(newUser.actif)}
                onChange={(v) =>
                  setNewUser((p) => ({ ...p, actif: Number(v) }))
                }
                options={["1", "0"]}
              />

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex items-center gap-2 rounded-2xl bg-blue-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-300"
                >
                  <Plus className="h-4 w-4" />
                  {creating ? "Creating..." : "Create user"}
                </button>
              </div>
            </form>
          </GlassPanel>

          <GlassPanel className="border-blue-400/10">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-blue-300/75">
                  Connected admin
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">
                  My admin profile
                </h3>
              </div>
              <ShieldCheck className="h-5 w-5 text-blue-300" />
            </div>

            <div className="space-y-3">
              <InfoRow label="Nom complet" value={fullName(currentUser)} />
              <InfoRow label="Email" value={currentUser.email} />
              <InfoRow label="Role" value={currentUser.role} />
              <InfoRow label="Activity" value={currentUser.activity || "—"} />
            </div>
          </GlassPanel>
        </div>

        <GlassPanel className="border-blue-400/10">
          <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-300/75">
                User administration
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">
                Full CRUD panel
              </h3>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users"
                className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/30"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredUsers.map((u) => (
              <div
                key={u.id}
                className="rounded-3xl border border-white/10 bg-white/5 p-5"
              >
                {editingId === u.id ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field
                      label="Nom"
                      value={editDraft.nom}
                      onChange={(v) =>
                        setEditDraft((p) => ({ ...p, nom: v }))
                      }
                    />
                    <Field
                      label="Prénom"
                      value={editDraft.prenom}
                      onChange={(v) =>
                        setEditDraft((p) => ({ ...p, prenom: v }))
                      }
                    />
                    <Field
                      label="Email"
                      value={editDraft.email}
                      onChange={(v) =>
                        setEditDraft((p) => ({ ...p, email: v }))
                      }
                    />
                    <Field
                      label="Activity"
                      value={editDraft.activity}
                      onChange={(v) =>
                        setEditDraft((p) => ({ ...p, activity: v }))
                      }
                    />
                    <SelectField
                      label="Role"
                      value={editDraft.role}
                      onChange={(v) =>
                        setEditDraft((p) => ({ ...p, role: v }))
                      }
                      options={["User", "Supervisor", "Admin"]}
                    />
                    <SelectField
                      label="Actif"
                      value={String(editDraft.actif)}
                      onChange={(v) =>
                        setEditDraft((p) => ({ ...p, actif: Number(v) }))
                      }
                      options={["1", "0"]}
                    />

                    <div className="md:col-span-2 flex flex-wrap gap-2">
                      <button
                        onClick={() => saveEdit(u.id)}
                        disabled={saving}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-blue-300"
                      >
                        <Pencil className="h-4 w-4" />
                        {saving ? "Saving..." : "Save"}
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-lg font-bold text-white">
                          {fullName(u)}
                        </h4>
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-semibold",
                            roleStyles[u.role]?.badge
                          )}
                        >
                          {u.role}
                        </span>
                        <UserStatusBadge actif={u.actif} />
                      </div>

                      <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-slate-500" />
                          {u.email}
                        </div>
                        <div className="flex items-center gap-2">
                          <Activity className="h-4 w-4 text-slate-500" />
                          {u.activity || "—"}
                        </div>
                        <div className="flex items-center gap-2">
                          <BadgeCheck className="h-4 w-4 text-slate-500" />
                          id: {u.id}
                        </div>
                        <div className="flex items-center gap-2">
                          <Lock className="h-4 w-4 text-slate-500" />
                          {u.created_at || "—"}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => startEdit(u)}
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-200 transition hover:bg-blue-400/15"
                      >
                        <Pencil className="h-4 w-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => deleteUser(u.id)}
                        disabled={deletingId === u.id}
                        className="inline-flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-400/15"
                      >
                        <Trash2 className="h-4 w-4" />
                        {deletingId === u.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </motion.main>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="text-sm font-medium text-white">{value}</span>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("login");
  const [users, setUsers] = useState([]);
  const [prospects, setProspects] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState("");

  async function refreshUsers() {
    try {
      setLoadingUsers(true);
      const data = await apiGet("get_users.php");
      const normalized = (data.users || []).map(normalizeUser);
      setUsers(normalized);

      if (currentUser) {
        const freshCurrentUser = normalized.find((u) => u.id === currentUser.id);
        if (freshCurrentUser) {
          setCurrentUser(freshCurrentUser);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingUsers(false);
    }
  }

  useEffect(() => {
    refreshUsers();
  }, []);

  async function handleLogin(email) {
    if (!email) {
      setLoginError("Please enter an email.");
      return;
    }

    try {
      setLoggingIn(true);
      setLoginError("");
      const data = await apiPost("login_user.php", { email });
      const user = normalizeUser(data.user);
      setCurrentUser(user);
      setScreen(roleToScreen(user.role));
      await refreshUsers();
    } catch (error) {
      setLoginError(error.message || "Login failed.");
    } finally {
      setLoggingIn(false);
    }
  }

  function handleLogout() {
    setCurrentUser(null);
    setScreen("login");
    setLoginError("");
  }

  function handleBackToMyWorkspace() {
    if (!currentUser) {
      setScreen("login");
      return;
    }
    setScreen(roleToScreen(currentUser.role));
  }

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <TechGrid />
      <TopBar currentUser={currentUser} onLogout={handleLogout} />

      {loadingUsers && currentUser ? (
        <div className="mx-auto max-w-7xl px-4 pt-4 text-sm text-slate-400 sm:px-6 lg:px-8">
          Syncing users with MySQL...
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        {screen === "login" && (
          <LoginScreen
            key="login"
            onLogin={handleLogin}
            loading={loggingIn}
            loginError={loginError}
          />
        )}

        {screen === "user" && currentUser && (
          <UserScreen
            key="user"
            currentUser={currentUser}
            onBack={handleBackToMyWorkspace}
            prospects={prospects}
            setProspects={setProspects}
          />
        )}

        {screen === "supervisor" && currentUser && (
          <SupervisorScreen
            key="supervisor"
            currentUser={currentUser}
            onBack={handleBackToMyWorkspace}
            users={users}
            refreshUsers={refreshUsers}
          />
        )}

        {screen === "admin" && currentUser && (
          <AdminScreen
            key="admin"
            currentUser={currentUser}
            onBack={handleBackToMyWorkspace}
            users={users}
            refreshUsers={refreshUsers}
            prospects={prospects}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
