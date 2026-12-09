import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Shell, PageHead } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useRoles } from "@/lib/roles";

export const Route = createFileRoute("/_authenticated/admin/professores")({
  head: () => ({
    meta: [
      { title: "Candidaturas de professores — Administração · Français+" },
      { name: "description", content: "Aprovar ou rejeitar candidaturas de professores." },
      { property: "og:title", content: "Administração — candidaturas de professores" },
      {
        property: "og:description",
        content: "Gestão de candidaturas de professores da Français+.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: TeacherApplications,
});

type App = {
  user_id: string;
  full_name: string;
  country: string;
  specialization: string;
  experience: string;
  qualifications: string;
  institution: string;
  bio: string;
  status: string;
  created_at: string;
  review_note: string | null;
};

function TeacherApplications() {
  const { isAdmin, loaded } = useRoles();
  const [apps, setApps] = useState<App[] | null>(null);
  const [filter, setFilter] = useState<"pending" | "approved" | "rejected">("pending");
  const [notes, setNotes] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("teacher_applications")
      .select("*")
      .eq("status", filter)
      .order("created_at", { ascending: true });
    if (error) toast.error("Não foi possível carregar as candidaturas.");
    else setApps(data as App[]);
  }, [filter]);
  useEffect(() => {
    if (isAdmin) void load();
  }, [isAdmin, load]);

  async function review(id: string, approve: boolean) {
    const note = notes[id]?.trim();
    const { error } = await supabase.rpc("review_teacher_application", {
      _user_id: id,
      _approve: approve,
      ...(note ? { _note: note } : {}),
    });
    if (error) toast.error("Operação recusada.");
    else {
      toast.success(approve ? "Professor aprovado." : "Candidatura rejeitada.");
      void load();
    }
  }

  if (!loaded)
    return (
      <Shell>
        <div className="h-64 animate-pulse rounded-lg bg-line/40" />
      </Shell>
    );
  if (!isAdmin)
    return (
      <Shell>
        <div className="surface mx-auto mt-16 max-w-md p-8 text-center">
          <p className="font-display text-xl font-semibold">Acesso reservado</p>
          <p className="mt-2 text-sm text-ink/60">Esta área é apenas para administradores.</p>
        </div>
      </Shell>
    );

  return (
    <Shell>
      <PageHead eyebrow="Administração" title="Candidaturas de professores">
        Só professores aprovados recebem permissões de professor. Cada decisão fica registada.
      </PageHead>
      <div className="flex gap-2">
        {(["pending", "approved", "rejected"] as const).map((s) => (
          <Button
            key={s}
            variant={filter === s ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(s)}
          >
            {{ pending: "Pendentes", approved: "Aprovadas", rejected: "Rejeitadas" }[s]}
          </Button>
        ))}
      </div>
      <div className="mt-6 space-y-4">
        {apps === null ? (
          <div className="h-32 animate-pulse rounded-lg bg-line/40" />
        ) : apps.length === 0 ? (
          <p className="text-sm text-ink/60">Nenhuma candidatura neste estado.</p>
        ) : (
          apps.map((a) => (
            <article key={a.user_id} className="surface p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-semibold">{a.full_name || "Sem nome"}</h2>
                <span className="text-xs text-ink/50">
                  {new Date(a.created_at).toLocaleDateString("pt-PT")} · {a.country}
                </span>
              </div>
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-ink/50">Especialização</dt>
                  <dd>{a.specialization || "—"}</dd>
                </div>
                <div>
                  <dt className="text-ink/50">Qualificações</dt>
                  <dd>{a.qualifications || "—"}</dd>
                </div>
                <div>
                  <dt className="text-ink/50">Experiência</dt>
                  <dd>{a.experience || "—"}</dd>
                </div>
                <div>
                  <dt className="text-ink/50">Instituição</dt>
                  <dd>{a.institution || "—"}</dd>
                </div>
              </dl>
              <p className="mt-3 whitespace-pre-line text-sm text-ink/80">{a.bio}</p>
              {a.review_note && <p className="mt-3 text-xs text-ink/50">Nota: {a.review_note}</p>}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <input
                  aria-label="Nota da decisão"
                  maxLength={1000}
                  placeholder="Nota (opcional)"
                  value={notes[a.user_id] ?? ""}
                  onChange={(e) => setNotes((n) => ({ ...n, [a.user_id]: e.target.value }))}
                  className="min-w-0 flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm"
                />
                {a.status !== "approved" && (
                  <Button size="sm" onClick={() => review(a.user_id, true)}>
                    Aprovar
                  </Button>
                )}
                {a.status !== "rejected" && (
                  <Button size="sm" variant="outline" onClick={() => review(a.user_id, false)}>
                    Rejeitar
                  </Button>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </Shell>
  );
}
