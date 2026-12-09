import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { useUser } from "@/lib/auth";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  CircleUserRound,
  GraduationCap,
  House,
  LibraryBig,
  LogOut,
  PencilLine,
  Menu,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ProfileAvatar, useProfileAvatar } from "@/components/profile-avatar";
import { SignOutDialog } from "@/components/sign-out";

function AccountButton() {
  const { user, ready } = useUser();
  const { name } = useProfileAvatar();
  const [logoutOpen, setLogoutOpen] = useState(false);
  if (!ready) return null;
  if (!user)
    return (
      <Link to="/auth" className="btn-ghost py-2 text-sm">
        Entrar
      </Link>
    );
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Abrir menu do perfil"
            className="size-11 rounded-full"
          >
            <ProfileAvatar />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          <DropdownMenuLabel className="grid gap-1 font-normal">
            <span className="truncate font-semibold text-foreground">{name || "A tua conta"}</span>
            <span className="truncate text-xs text-muted-foreground">{user.email}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link to="/painel" className="cursor-pointer">
              <CircleUserRound className="size-4" />O meu perfil
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={(event) => {
              event.preventDefault();
              setLogoutOpen(true);
            }}
            className="min-h-11 cursor-pointer text-destructive focus:text-destructive"
          >
            <span className="inline-flex items-center gap-2">
              <LogOut className="size-4" />
              Terminar sessão
            </span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <SignOutDialog open={logoutOpen} onOpenChange={setLogoutOpen} />
    </>
  );
}

const nav = [
  { to: "/aprender", label: "Percurso" },
  { to: "/gramatica", label: "Gramática" },
  { to: "/vocabulario", label: "Vocabulário" },
  { to: "/revisao", label: "Revisão" },
  { to: "/exames", label: "Exames" },
  { to: "/pesquisa", label: "Pesquisar" },
] as const;

const explore = [
  { to: "/ia", label: "Professeur IA" },
  { to: "/cultura", label: "Cultura" },
  { to: "/comunidade", label: "Comunidade" },
  { to: "/blog", label: "Blog" },
  { to: "/certificados", label: "Certificados" },
  { to: "/premium", label: "Premium" },
] as const;

function ExploreMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Explorar">
          <Menu />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Estudar</DropdownMenuLabel>
        {nav.map((n) => (
          <DropdownMenuItem asChild key={n.to}>
            <Link to={n.to}>{n.label}</Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Em breve</DropdownMenuLabel>
        {explore.map((n) => (
          <DropdownMenuItem asChild key={n.to}>
            <Link to={n.to}>{n.label}</Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/painel">O meu painel</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const bottom = [
  { to: "/", label: "Início", icon: House },
  { to: "/aprender", label: "Aprender", icon: GraduationCap },
  { to: "/praticar", label: "Praticar", icon: PencilLine },
  { to: "/exames", label: "Recursos", icon: LibraryBig },
  { to: "/painel", label: "Perfil", icon: CircleUserRound },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", h, { passive: true });
    h();
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <div className="h-1 w-full mosaic-band-animated" />
      <div
        className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "glass shadow-[var(--shadow-soft)]" : "bg-background"}`}
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <header className="flex items-center justify-between py-4">
            <Link to="/" className="flex items-baseline gap-2 group">
              <span className="grid size-9 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground transition-transform group-hover:scale-105">
                F+
              </span>
              <span className="font-display text-xl font-bold tracking-tight">Français+</span>
              <span className="hidden text-xs font-semibold uppercase tracking-wider text-terracotta sm:inline">
                Moçambique
              </span>
            </Link>
            <nav
              className="hidden items-center gap-4 text-sm font-medium xl:flex"
              aria-label="Principal"
            >
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className="relative py-1 text-ink/60 transition-colors hover:text-ink"
                  activeProps={{
                    className:
                      "text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary",
                  }}
                >
                  {n.label}
                </Link>
              ))}
              <ThemeToggle />
              <ExploreMenu />
              <Link to="/painel" className="btn-primary py-2 text-sm">
                O meu painel
              </Link>
              <AccountButton />
            </nav>
            <div className="flex items-center gap-2 xl:hidden">
              <ThemeToggle />
              <ExploreMenu />
              <AccountButton />
            </div>
          </header>
        </div>
      </div>
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <main className="animate-fade-in">{children}</main>
        <footer className="mt-20 border-t border-line py-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="font-display text-lg font-bold">
                Français+ <span className="text-terracotta">Moçambique</span>
              </div>
              <div className="mt-1 text-sm text-ink/40">
                Aprender. Praticar. Preparar. Comunicar. Evoluir.
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-ink/40">
              <Link to="/aprender" className="hover:text-ink/70">
                Percurso
              </Link>
              <Link to="/gramatica" className="hover:text-ink/70">
                Gramática
              </Link>
              <Link to="/vocabulario" className="hover:text-ink/70">
                Vocabulário
              </Link>
              <Link to="/revisao" className="hover:text-ink/70">
                Revisão
              </Link>
              <Link to="/exames" className="hover:text-ink/70">
                Exames
              </Link>
              <Link to="/praticar" className="hover:text-ink/70">
                Praticar
              </Link>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <div className="h-1 w-8 rounded-full bg-primary" />
            <div className="h-1 w-8 rounded-full bg-terracotta" />
            <div className="h-1 w-8 rounded-full bg-sun" />
            <div className="h-1 w-8 rounded-full bg-leaf" />
          </div>
        </footer>
      </div>
      <nav
        className="fixed inset-x-0 bottom-0 z-50 glass lg:hidden"
        aria-label="Navegação inferior"
      >
        <div className="grid grid-cols-5">
          {bottom.map((b) => {
            const Icon = b.icon;
            return (
              <Link
                key={b.label}
                to={b.to}
                activeOptions={{ exact: b.to === "/" }}
                className="flex flex-col items-center gap-1 py-2.5 text-ink/40 transition-colors"
                activeProps={{ className: "text-moss" }}
              >
                <Icon className="size-5" aria-hidden />
                <span className="text-[10px] font-semibold">{b.label}</span>
                <span className="size-1 rounded-full bg-current opacity-0 [[data-status=active]_&]:opacity-100" />
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function PageHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="pb-8 pt-8 animate-slide-up">
      <div className="eyebrow">{eyebrow}</div>
      <h1 className="mt-3 max-w-[22ch] font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h1>
      {children && <div className="mt-4 max-w-[60ch] text-ink/60 leading-relaxed">{children}</div>}
    </div>
  );
}

export function Soon({ title, phase }: { title: string; phase: string }) {
  return (
    <div className="surface flex items-center justify-between gap-4 p-5 opacity-80">
      <span className="font-medium">{title}</span>
      <span className="shrink-0 rounded-full bg-terracotta/10 px-3 py-1 text-xs font-semibold text-terracotta">
        Em breve · {phase}
      </span>
    </div>
  );
}
