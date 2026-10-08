import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Globe2 } from "lucide-react";
import { useEffect, useState } from "react";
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
      { name: "description", content: "Cria a tua conta para guardar o teu progresso de francês online." },
      { property: "og:title", content: "Entrar — Français+ Moçambique" },
      { property: "og:description", content: "Guarda o teu progresso em qualquer dispositivo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"in" | "up" | "forgot">("in");
  const [name, setName] = useState("");
  const [acad, setAcad] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const { user } = useUser();
  const nav = useNavigate();

  useEffect(() => { if (user) nav({ to: "/painel", replace: true }); }, [user, nav]);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    if (mode === "forgot") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
      if (error) toast.error("Não foi possível enviar o link de recuperação."); else setSent(true);
    } else if (mode === "up") {
      if (!isStrongPassword(pw)) { toast.error("Cria uma palavra-passe mais forte."); setBusy(false); return; }
      if (pw !== confirmPw) { toast.error("As palavras-passe não coincidem."); setBusy(false); return; }
      const { error } = await supabase.auth.signUp({ email, password: pw, options: { emailRedirectTo: window.location.origin, data: { display_name: name, academic_level: acad } } });
      if (error) toast.error(error.message); else toast.success("Conta criada. Bem-vindo ao Français+!");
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
    <main className="min-h-screen bg-background p-4 sm:p-6">
      <ThemeToggle className="fixed right-5 top-5 z-20 bg-card" />
      <section className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-5xl overflow-hidden rounded-lg border border-border bg-card shadow-2xl shadow-foreground/10">
        <aside className="relative hidden w-[46%] flex-col overflow-hidden bg-primary p-10 text-primary-foreground md:flex lg:p-12">
          <div className="absolute -left-24 -top-24 size-64 rounded-full bg-terracotta/35" />
          <div className="absolute -bottom-28 -right-24 size-80 rounded-full bg-sun/30" />
          <div className="relative z-10 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-md bg-primary-foreground font-bold text-primary">F+</span><span className="text-2xl font-bold">Français+ <span className="font-normal opacity-80">Moçambique</span></span></div>
          <div className="relative z-10 my-auto">
            <Globe2 className="mb-6 size-9 text-sun" />
            <h1 className="max-w-[10ch] text-5xl font-bold leading-[1.08]">Aprende francês <span className="text-sun">sem fronteiras.</span></h1>
            <p className="mt-6 max-w-sm text-lg text-primary-foreground/75">Uma experiência educativa ligada a Moçambique e aberta ao mundo francófono.</p>
          </div>
          <div className="relative z-10 grid grid-cols-4 gap-2"><div className="h-2 rounded-full bg-terracotta"/><div className="h-2 rounded-full bg-primary-foreground"/><div className="h-2 rounded-full bg-sun"/><div className="h-2 rounded-full bg-leaf"/></div>
        </aside>
        <div className="flex w-full items-center p-6 sm:p-10 md:w-[54%] lg:p-16">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 md:hidden"><span className="text-xl font-bold">Français+ <span className="text-terracotta">Moçambique</span></span></div>
            <div className="eyebrow">{mode === "in" ? "Bon retour !" : mode === "up" ? "Bienvenue !" : "Recuperar acesso"}</div>
            <h1 className="mt-2 font-display text-3xl font-bold">{mode === "in" ? "Entrar na tua conta" : mode === "up" ? "Criar conta grátis" : "Esqueceste a palavra-passe?"}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{mode === "forgot" ? "Enviaremos um link seguro para definires uma nova palavra-passe." : "O teu progresso fica guardado online e acessível em qualquer dispositivo."}</p>
        {sent ? (
          <div className="mt-8 rounded-md border border-leaf/30 bg-leaf/10 p-5 text-sm">Enviámos um link de recuperação para <b>{email}</b>. Verifica a caixa de entrada.</div>
        ) : (
          <div className="mt-8 space-y-5">
            {mode !== "forgot" && <><Button type="button" variant="outline" onClick={google} className="w-full py-5">Continuar com Google</Button><div className="flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border"/>ou usa o teu email<span className="h-px flex-1 bg-border"/></div></>}
            <form onSubmit={submit} className="space-y-4">
              {mode === "up" && <label className="block text-sm font-semibold">Nome completo<input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-3 font-normal" /></label>}
              {mode === "up" && (
                <label className="block text-sm font-semibold">Nível académico
                  <select required value={acad} onChange={(e) => setAcad(e.target.value)} className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-3 font-normal">
                    <option value="" disabled>Escolhe o teu nível</option>
                    {ACADEMIC_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                </label>
              )}
              <label className="block text-sm font-semibold">Email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@exemplo.com" className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-3 font-normal" /></label>
              {mode !== "forgot" && <label className="block text-sm font-semibold">Palavra-passe
                <span className="relative mt-1.5 block"><input required type={showPw ? "text" : "password"} minLength={8} value={pw} onChange={(e) => setPw(e.target.value)} className="w-full rounded-md border border-input bg-background px-3 py-3 pr-11 font-normal" />
                <Button type="button" variant="ghost" size="icon" onClick={() => setShowPw(!showPw)} className="absolute right-1 top-1" aria-label={showPw ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}>{showPw ? <EyeOff /> : <Eye />}</Button></span></label>}
              {mode === "up" && <><label className="block text-sm font-semibold">Confirmar palavra-passe<input required type={showPw ? "text" : "password"} value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-3 font-normal" /></label><p className="text-xs text-muted-foreground">Usa pelo menos 8 caracteres, incluindo maiúscula, minúscula, número e símbolo.</p></>}
              {mode === "in" && <Button type="button" variant="link" onClick={() => setMode("forgot")} className="h-auto p-0">Esqueci a palavra-passe</Button>}
              <Button type="submit" disabled={busy} className="w-full py-5">{busy ? "Aguarda…" : mode === "in" ? "Entrar" : mode === "up" ? "Criar conta" : "Enviar link de recuperação"}</Button>
            </form>
            <Button type="button" variant="link" onClick={() => { setSent(false); setMode(mode === "in" ? "up" : "in"); }} className="w-full">
              {mode === "in" ? "Ainda não tens conta? Regista-te" : "Voltar ao início de sessão"}
            </Button>
          </div>
        )}
          </div>
        </div>
      </section>
    </main>
  );
}
