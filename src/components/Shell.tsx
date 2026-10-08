import { Link, useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/lib/auth";
import { clearLocalProgress } from "@/lib/progress";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { BookOpen, CircleUserRound, GraduationCap, House, LibraryBig, LogOut, PencilLine, Search } from "lucide-react";

function AccountButton() {
  const { user, ready } = useUser();
  const nav = useNavigate();
  if (!ready) return null;
  if (!user) return <Link to="/auth" className="text-ink/70 hover:text-ink">Entrar</Link>;
  return (
    <Button variant="ghost" size="sm" className="text-ink/70" onClick={async () => {
      await supabase.auth.signOut(); clearLocalProgress(); nav({ to: "/auth", replace: true });
    }}><LogOut />Sair</Button>
  );
}

const nav = [
  { to: "/aprender", label: "Percurso" },
  { to: "/gramatica", label: "Gramática" },
  { to: "/vocabulario", label: "Vocabulário" },
  { to: "/exames", label: "Exames" },
  { to: "/pesquisa", label: "Pesquisar" },
] as const;

const bottom = [
  { to: "/", label: "Início", icon: House },
  { to: "/aprender", label: "Aprender", icon: GraduationCap },
  { to: "/praticar", label: "Praticar", icon: PencilLine },
  { to: "/exames", label: "Recursos", icon: LibraryBig },
  { to: "/painel", label: "Perfil", icon: CircleUserRound },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <div className="h-1 w-full mosaic-band" />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between border-b border-line py-5">
          <Link to="/" className="flex items-baseline gap-1.5">
            <span className="grid size-9 place-items-center rounded-md bg-primary font-display text-sm font-bold text-primary-foreground">F+</span>
            <span className="font-display text-xl font-bold">Français+</span>
            <span className="hidden text-xs font-semibold uppercase text-terracotta sm:inline">Moçambique</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Principal">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-ink/70 transition-colors hover:text-ink" activeProps={{ className: "text-ink" }}>{n.label}</Link>
            ))}
            <ThemeToggle />
            <Link to="/painel" className="btn-primary py-2">O meu painel</Link>
            <AccountButton />
          </nav>
        </header>
        <main>{children}</main>
        <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line py-10 sm:flex-row sm:items-center">
          <div className="font-display text-lg font-bold">Français+ <span className="text-terracotta">Moçambique</span></div>
          <div className="text-sm text-ink/50">Aprender. Praticar. Preparar. Comunicar. Evoluir.</div>
        </footer>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-card/80 backdrop-blur-md lg:hidden" aria-label="Navegação inferior">
        <div className="grid grid-cols-5">
          {bottom.map((b) => {
            const Icon = b.icon;
            return (
            <Link key={b.label} to={b.to} activeOptions={{ exact: b.to === "/" }}
              className="flex flex-col items-center gap-1 py-2.5 text-ink/50" activeProps={{ className: "text-moss" }}>
              <Icon className="size-4" aria-hidden />
              <span className="text-[11px] font-medium">{b.label}</span>
            </Link>
          )})}
        </div>
      </nav>
    </div>
  );
}

export function PageHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="pb-8 pt-6">
      <div className="eyebrow">{eyebrow}</div>
      <h1 className="mt-3 max-w-[22ch] font-display text-3xl font-semibold text-balance sm:text-4xl">{title}</h1>
      {children && <div className="mt-4 max-w-[60ch] text-ink/70">{children}</div>}
    </div>
  );
}

export function Soon({ title, phase }: { title: string; phase: string }) {
  return (
    <div className="surface flex items-center justify-between gap-4 p-5">
      <span className="font-medium">{title}</span>
      <span className="rounded-full bg-terracotta/10 px-3 py-1 text-xs font-medium text-terracotta">Em breve · {phase}</span>
    </div>
  );
}
