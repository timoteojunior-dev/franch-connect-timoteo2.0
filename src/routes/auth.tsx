import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Shell } from "@/components/Shell";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useUser } from "@/lib/auth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Entrar ou criar conta — Français+ Moçambique" },
      { name: "description", content: "Cria a tua conta para guardar o teu progresso de francês online." },
      { property: "og:title", content: "Entrar — Français+ Moçambique" },
      { property: "og:description", content: "Guarda o teu progresso em qualquer dispositivo." },
    ],
  }),
  component: AuthPage,
});

const ACADEMIC_LEVELS = [
  "Ensino Secundário — 1º ciclo (7ª–9ª classe)",
  "Ensino Secundário — 2º ciclo (10ª–12ª classe)",
  "Ensino Técnico-Profissional",
  "Ensino Superior — Licenciatura",
  "Ensino Superior — Mestrado/Doutoramento",
  "Professor(a)",
  "Profissional / Autodidata",
];

function AuthPage() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [name, setName] = useState("");
  const [acad, setAcad] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const { user } = useUser();
  const nav = useNavigate();

  useEffect(() => { if (user) nav({ to: "/painel", replace: true }); }, [user, nav]);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    if (mode === "up") {
      const { error } = await supabase.auth.signUp({ email, password: pw, options: { emailRedirectTo: window.location.origin, data: { display_name: name, academic_level: acad } } });
      if (error) toast.error(error.message); else setSent(true);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
      if (error) toast.error("Email ou palavra-passe incorrectos.");
    }
    setBusy(false);
  }

  async function google() {
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (r.error) toast.error("Não foi possível entrar com Google.");
  }

  return (
    <Shell>
      <section className="mx-auto max-w-md py-10">
        <div className="eyebrow">{mode === "in" ? "Bon retour !" : "Bienvenue !"}</div>
        <h1 className="mt-2 font-display text-3xl font-semibold">{mode === "in" ? "Entrar na tua conta" : "Criar conta grátis"}</h1>
        <p className="mt-2 text-sm text-ink/60">O teu progresso fica guardado online e acessível em qualquer dispositivo.</p>
        {sent ? (
          <div className="surface mt-8 p-6 text-sm">Enviámos um email para <b>{email}</b>. Abre o link para confirmar a tua conta.</div>
        ) : (
          <div className="surface mt-8 space-y-4 p-6">
            <button onClick={google} className="w-full rounded-full px-4 py-2.5 text-sm font-medium ring-1 ring-line hover:bg-line/30">Continuar com Google</button>
            <div className="text-center text-xs text-ink/40">ou</div>
            <form onSubmit={submit} className="space-y-3">
              {mode === "up" && <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="O teu nome" className="w-full rounded-lg bg-background px-3 py-2.5 text-sm ring-1 ring-line" />}
              {mode === "up" && (
                <label className="block text-sm">
                  <span className="mb-1 block text-ink/70">Nível académico</span>
                  <select required value={acad} onChange={(e) => setAcad(e.target.value)} className="w-full rounded-lg bg-background px-3 py-2.5 text-sm ring-1 ring-line">
                    <option value="" disabled>Escolhe o teu nível</option>
                    {ACADEMIC_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                </label>
              )}
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-lg bg-background px-3 py-2.5 text-sm ring-1 ring-line" />
              <input required type="password" minLength={6} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Palavra-passe" className="w-full rounded-lg bg-background px-3 py-2.5 text-sm ring-1 ring-line" />
              <button disabled={busy} className="btn-primary w-full">{busy ? "Aguarda…" : mode === "in" ? "Entrar" : "Criar conta"}</button>
            </form>
            <button onClick={() => setMode(mode === "in" ? "up" : "in")} className="w-full text-sm text-moss underline">
              {mode === "in" ? "Ainda não tens conta? Regista-te" : "Já tens conta? Entra"}
            </button>
          </div>
        )}
      </section>
    </Shell>
  );
}
