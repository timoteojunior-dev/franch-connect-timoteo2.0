import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { isStrongPassword } from "@/lib/academic-levels";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Criar nova palavra-passe — Français+ Moçambique" },
      {
        name: "description",
        content: "Define uma nova palavra-passe segura para a tua conta Français+.",
      },
      { property: "og:title", content: "Recuperar acesso — Français+ Moçambique" },
      { property: "og:description", content: "Define uma nova palavra-passe segura." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [recovery, setRecovery] = useState(false);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setRecovery(window.location.hash.includes("type=recovery"));
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setRecovery(true);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function submit(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    if (!isStrongPassword(password)) {
      toast.error("A palavra-passe ainda não cumpre todos os requisitos.");
      return;
    }
    if (password !== confirm) {
      toast.error("As palavras-passe não coincidem.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) toast.error("O link expirou ou não foi possível atualizar a palavra-passe.");
    else setDone(true);
  }

  return (
    <main className="grid min-h-screen place-items-center bg-background p-5">
      <ThemeToggle className="fixed right-5 top-5" />
      <section className="surface w-full max-w-md p-7 sm:p-9">
        <div className="mb-6 grid size-11 place-items-center rounded-md bg-primary text-primary-foreground">
          <LockKeyhole />
        </div>
        <h1 className="font-display text-3xl font-bold">
          {done ? "Acesso recuperado" : "Nova palavra-passe"}
        </h1>
        {done ? (
          <div className="mt-4">
            <p className="text-muted-foreground">
              A tua palavra-passe foi atualizada com segurança.
            </p>
            <Button asChild className="mt-6 w-full">
              <Link to="/auth">Voltar ao acesso</Link>
            </Button>
          </div>
        ) : recovery ? (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block text-sm font-semibold">
              Nova palavra-passe
              <span className="relative mt-1.5 block">
                <input
                  required
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-3 pr-11"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setShow(!show)}
                  className="absolute right-1 top-1"
                  aria-label={show ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                >
                  {show ? <EyeOff /> : <Eye />}
                </Button>
              </span>
            </label>
            <label className="block text-sm font-semibold">
              Confirmar palavra-passe
              <input
                required
                type={show ? "text" : "password"}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-3"
              />
            </label>
            <p className="text-xs text-muted-foreground">
              Mínimo de 8 caracteres, com maiúscula, minúscula, número e símbolo.
            </p>
            <Button type="submit" disabled={busy} className="w-full">
              {busy ? "A atualizar…" : "Atualizar palavra-passe"}
            </Button>
          </form>
        ) : (
          <div className="mt-4">
            <p className="text-muted-foreground">Este link de recuperação é inválido ou expirou.</p>
            <Button asChild variant="outline" className="mt-6 w-full">
              <Link to="/auth">Pedir novo link</Link>
            </Button>
          </div>
        )}
      </section>
    </main>
  );
}
