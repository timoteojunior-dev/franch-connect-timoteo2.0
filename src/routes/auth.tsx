import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Eye,
  EyeOff,
  Globe2,
  GraduationCap,
  Presentation,
  MailCheck,
  ArrowLeft,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useUser } from "@/lib/auth";
import { ACADEMIC_LEVELS, isStrongPassword } from "@/lib/academic-levels";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Entrar ou criar conta — Français+ Moçambique" },
      {
        name: "description",
        content: "Entra ou regista-te como estudante ou professor de francês.",
      },
      { property: "og:title", content: "Entrar — Français+ Moçambique" },
      {
        property: "og:description",
        content: "Contas de estudante e de professor para aprender e ensinar francês.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

type Mode = "in" | "choose" | "student" | "teacher" | "forgot";
const FR_LEVELS = ["Não sei ainda", "A1", "A2", "B1", "B2", "C1", "C2"];
const LANGS = ["Português", "Français", "English"];
const input = "mt-1.5 w-full rounded-md border border-input bg-background px-3 py-3 font-normal";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      {children}
    </label>
  );
}

function AuthPage() {
  const [mode, setMode] = useState<Mode>("in");
  const [f, setF] = useState({
    name: "",
    email: "",
    pw: "",
    confirm: "",
    country: "Moçambique",
    lang: "Português",
    level: "Não sei ainda",
    acad: "",
    spec: "",
    exp: "",
    qual: "",
    inst: "",
    bio: "",
    terms: false,
  });
  const set =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setF((x) => ({
        ...x,
        [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value,
      }));
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<null | "reset" | "confirm">(null);
  const [needsConfirm, setNeedsConfirm] = useState(false);
  const { user } = useUser();
  const nav = useNavigate();

  useEffect(() => {
    if (user) nav({ to: "/painel", replace: true });
  }, [user, nav]);

  async function resend() {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: f.email,
      options: { emailRedirectTo: window.location.origin },
    });
    if (error) toast.error("Aguarda um pouco antes de pedir outro email.");
    else toast.success("Enviámos um novo link de confirmação.");
  }

  async function submit(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    const email = f.email.trim().toLowerCase();
    if (mode === "forgot") {
      setBusy(true);
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      setBusy(false);
      if (error) toast.error("Não foi possível enviar o link de recuperação.");
      else setSent("reset");
      return;
    }
    if (mode === "in") {
      setBusy(true);
      const { error } = await supabase.auth.signInWithPassword({ email, password: f.pw });
      setBusy(false);
      if (error) {
        if (/confirm/i.test(error.message)) {
          setNeedsConfirm(true);
          toast.error("Confirma primeiro o teu email.");
        } else toast.error("Email ou palavra-passe incorrectos.");
      }
      return;
    }
    // Sign-up (student or teacher)
    if (f.name.trim().length < 2) {
      toast.error("Escreve o teu nome completo.");
      return;
    }
    if (!isStrongPassword(f.pw)) {
      toast.error("Cria uma palavra-passe mais forte.");
      return;
    }
    if (f.pw !== f.confirm) {
      toast.error("As palavras-passe não coincidem.");
      return;
    }
    if (!f.terms) {
      toast.error("Aceita os termos e a política de privacidade.");
      return;
    }
    if (mode === "teacher" && (!f.spec.trim() || !f.qual.trim() || f.bio.trim().length < 30)) {
      toast.error(
        "Preenche especialização, qualificações e uma apresentação (mín. 30 caracteres).",
      );
      return;
    }
    setBusy(true);
    const data: Record<string, string> = {
      account_type: mode,
      display_name: f.name.trim(),
      country: f.country.trim(),
      preferred_language: f.lang,
    };
    if (mode === "student") {
      data["french_level"] = f.level === "Não sei ainda" ? "" : f.level;
      data["academic_level"] = f.acad;
    } else
      Object.assign(data, {
        specialization: f.spec.trim(),
        experience: f.exp.trim(),
        qualifications: f.qual.trim(),
        institution: f.inst.trim(),
        bio: f.bio.trim(),
        ["academic_level"]: "Professor(a)",
      });
    const { error } = await supabase.auth.signUp({
      email,
      password: f.pw,
      options: { emailRedirectTo: window.location.origin, data },
    });
    setBusy(false);
    if (error)
      toast.error(
        /already|registered/i.test(error.message)
          ? "Este email já tem conta. Entra ou recupera a palavra-passe."
          : error.message,
      );
    else setSent("confirm");
  }

  async function google() {
    const r = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (r.error) toast.error("Não foi possível entrar com Google.");
  }

  const isSignup = mode === "student" || mode === "teacher";
  const heading = {
    in: ["Bon retour !", "Entrar na tua conta"],
    choose: ["Bienvenue !", "Como queres usar o Français+?"],
    student: ["Estudante", "Criar conta de estudante"],
    teacher: ["Professor", "Candidatura de professor"],
    forgot: ["Recuperar acesso", "Esqueceste a palavra-passe?"],
  }[mode];

  return (
    <main className="min-h-screen bg-background p-4 sm:p-6">
      <ThemeToggle className="fixed right-5 top-5 z-20 bg-card" />
      <section className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-5xl overflow-hidden rounded-lg border border-border bg-card shadow-2xl shadow-foreground/10">
        <aside className="relative hidden w-[42%] flex-col overflow-hidden bg-primary p-10 text-primary-foreground md:flex lg:p-12">
          <div className="absolute inset-x-0 top-0 h-1 mosaic-band-animated" />
          <div className="relative z-10 flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-md bg-primary-foreground font-bold text-primary">
              F+
            </span>
            <span className="text-2xl font-bold">
              Français+ <span className="font-normal opacity-80">Moçambique</span>
            </span>
          </div>
          <div className="relative z-10 my-auto animate-slide-up">
            <Globe2 className="mb-6 size-9 text-sun" />
            <h1 className="max-w-[12ch] font-display text-5xl font-bold leading-[1.08]">
              Apprenez le français. <span className="text-sun">Découvrez le monde.</span>
            </h1>
            <p className="mt-6 max-w-sm text-lg text-primary-foreground/75">
              Aprende, pratica e ensina francês numa plataforma pensada para Moçambique.
            </p>
          </div>
          <div className="relative z-10 grid grid-cols-3 gap-2">
            <div className="h-2 rounded-full bg-primary-foreground/40" />
            <div className="h-2 rounded-full bg-primary-foreground" />
            <div className="h-2 rounded-full bg-terracotta" />
          </div>
        </aside>
        <div className="flex w-full items-start overflow-y-auto p-6 sm:p-10 md:w-[58%] lg:p-14">
          <div className="mx-auto my-auto w-full max-w-md py-4">
            <div className="mb-8 md:hidden">
              <span className="text-xl font-bold">
                Français+ <span className="text-terracotta">Moçambique</span>
              </span>
            </div>
            {mode !== "in" && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSent(null);
                  setMode(isSignup ? "choose" : "in");
                }}
                className="-ml-3 mb-3"
              >
                <ArrowLeft /> Voltar
              </Button>
            )}
            <div className="eyebrow">{heading[0]}</div>
            <h1 className="mt-2 font-display text-3xl font-bold">{heading[1]}</h1>

            {sent === "confirm" ? (
              <div className="mt-8 rounded-md border border-leaf/30 bg-leaf/10 p-5 text-sm">
                <MailCheck className="mb-3 size-6 text-leaf" />
                <p>
                  Enviámos um link de confirmação para <b>{f.email}</b>. Abre o email e clica no
                  link para activar a conta — só depois poderás entrar.
                </p>
                {mode === "teacher" && (
                  <p className="mt-3">
                    A tua candidatura de professor fica <b>pendente</b> até um administrador a
                    analisar. Entretanto podes usar a plataforma como estudante.
                  </p>
                )}
                <Button type="button" variant="link" onClick={resend} className="mt-2 h-auto p-0">
                  Não recebeste? Reenviar email
                </Button>
              </div>
            ) : sent === "reset" ? (
              <div className="mt-8 rounded-md border border-leaf/30 bg-leaf/10 p-5 text-sm">
                Enviámos um link de recuperação para <b>{f.email}</b>. Verifica a caixa de entrada.
              </div>
            ) : mode === "choose" ? (
              <div className="mt-8 grid gap-4">
                <RoleCard
                  icon={<GraduationCap className="size-6" />}
                  title="Registar como Estudante"
                  text="Começa a tua jornada de aprendizagem do francês, explora cursos, participa em desafios e acompanha a tua evolução."
                  onClick={() => setMode("student")}
                />
                <RoleCard
                  icon={<Presentation className="size-6" />}
                  title="Registar como Professor"
                  text="Ensina francês, cria aulas, organiza turmas e acompanha estudantes. A conta de professor é activada após aprovação."
                  onClick={() => setMode("teacher")}
                />
                <Button type="button" variant="link" onClick={() => setMode("in")}>
                  Já tens conta? Entrar
                </Button>
              </div>
            ) : (
              <div className="mt-8 space-y-5">
                {mode === "in" && (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={google}
                      className="w-full py-5"
                    >
                      Continuar com Google
                    </Button>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="h-px flex-1 bg-border" />
                      ou usa o teu email
                      <span className="h-px flex-1 bg-border" />
                    </div>
                  </>
                )}
                <form onSubmit={submit} className="space-y-4" noValidate={false}>
                  {isSignup && (
                    <Field label="Nome completo">
                      <input
                        required
                        maxLength={120}
                        value={f.name}
                        onChange={set("name")}
                        autoComplete="name"
                        className={input}
                      />
                    </Field>
                  )}
                  <Field label={mode === "teacher" ? "Email profissional" : "Email"}>
                    <input
                      required
                      type="email"
                      maxLength={254}
                      value={f.email}
                      onChange={set("email")}
                      autoComplete="email"
                      placeholder="nome@exemplo.com"
                      className={input}
                    />
                  </Field>
                  {mode !== "forgot" && (
                    <Field label="Palavra-passe">
                      <span className="relative mt-1.5 block">
                        <input
                          required
                          type={showPw ? "text" : "password"}
                          minLength={8}
                          value={f.pw}
                          onChange={set("pw")}
                          autoComplete={isSignup ? "new-password" : "current-password"}
                          className="w-full rounded-md border border-input bg-background px-3 py-3 pr-11 font-normal"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setShowPw(!showPw)}
                          className="absolute right-1 top-1"
                          aria-label={showPw ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                        >
                          {showPw ? <EyeOff /> : <Eye />}
                        </Button>
                      </span>
                    </Field>
                  )}
                  {isSignup && (
                    <>
                      <Field label="Confirmar palavra-passe">
                        <input
                          required
                          type={showPw ? "text" : "password"}
                          value={f.confirm}
                          onChange={set("confirm")}
                          autoComplete="new-password"
                          className={input}
                        />
                      </Field>
                      <p className="text-xs text-muted-foreground">
                        Pelo menos 8 caracteres, com maiúscula, minúscula, número e símbolo.
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="País">
                          <input
                            required
                            maxLength={80}
                            value={f.country}
                            onChange={set("country")}
                            className={input}
                          />
                        </Field>
                        <Field label="Idioma preferido">
                          <select value={f.lang} onChange={set("lang")} className={input}>
                            {LANGS.map((l) => (
                              <option key={l}>{l}</option>
                            ))}
                          </select>
                        </Field>
                      </div>
                    </>
                  )}
                  {mode === "student" && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Nível de francês">
                        <select value={f.level} onChange={set("level")} className={input}>
                          {FR_LEVELS.map((l) => (
                            <option key={l}>{l}</option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Nível académico">
                        <select required value={f.acad} onChange={set("acad")} className={input}>
                          <option value="" disabled>
                            Escolhe
                          </option>
                          {ACADEMIC_LEVELS.filter((l) => l !== "Professor(a)").map((l) => (
                            <option key={l}>{l}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  )}
                  {mode === "teacher" && (
                    <>
                      <Field label="Área de especialização">
                        <input
                          required
                          maxLength={200}
                          value={f.spec}
                          onChange={set("spec")}
                          placeholder="Ex.: FLE, ensino secundário, DELF"
                          className={input}
                        />
                      </Field>
                      <Field label="Qualificações académicas">
                        <input
                          required
                          maxLength={1000}
                          value={f.qual}
                          onChange={set("qual")}
                          placeholder="Ex.: Licenciatura em Ensino de Francês"
                          className={input}
                        />
                      </Field>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Experiência (anos/descrição)">
                          <input
                            maxLength={1000}
                            value={f.exp}
                            onChange={set("exp")}
                            className={input}
                          />
                        </Field>
                        <Field label="Instituição (opcional)">
                          <input
                            maxLength={200}
                            value={f.inst}
                            onChange={set("inst")}
                            className={input}
                          />
                        </Field>
                      </div>
                      <Field label="Breve apresentação profissional">
                        <textarea
                          required
                          minLength={30}
                          maxLength={2000}
                          rows={4}
                          value={f.bio}
                          onChange={set("bio")}
                          className={input}
                        />
                      </Field>
                    </>
                  )}
                  {isSignup && (
                    <label className="flex items-start gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={f.terms}
                        onChange={set("terms")}
                        className="mt-1 size-4 accent-primary"
                      />{" "}
                      Aceito os termos de utilização e a política de privacidade.
                    </label>
                  )}
                  {mode === "in" && (
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => setMode("forgot")}
                      className="h-auto p-0"
                    >
                      Esqueci a palavra-passe
                    </Button>
                  )}
                  {needsConfirm && mode === "in" && (
                    <div className="rounded-md bg-secondary p-3 text-sm">
                      O teu email ainda não foi confirmado.{" "}
                      <Button type="button" variant="link" onClick={resend} className="h-auto p-0">
                        Reenviar link de confirmação
                      </Button>
                    </div>
                  )}
                  <Button type="submit" disabled={busy} className="w-full py-5">
                    {busy
                      ? "Aguarda…"
                      : mode === "in"
                        ? "Entrar"
                        : mode === "forgot"
                          ? "Enviar link de recuperação"
                          : mode === "teacher"
                            ? "Enviar candidatura"
                            : "Criar conta"}
                  </Button>
                </form>
                {mode === "in" && (
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setMode("choose")}
                    className="w-full"
                  >
                    Ainda não tens conta? Regista-te
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function RoleCard({
  icon,
  title,
  text,
  onClick,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="card-hover group rounded-lg border border-border bg-background p-5 text-left transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-primary"
    >
      <span className="grid size-11 place-items-center rounded-md bg-primary/10 text-primary">
        {icon}
      </span>
      <span className="mt-4 block font-display text-lg font-bold">{title}</span>
      <span className="mt-1 block text-sm text-muted-foreground">{text}</span>
      <span className="mt-4 inline-block text-sm font-semibold text-primary group-hover:underline">
        Continuar →
      </span>
    </button>
  );
}
