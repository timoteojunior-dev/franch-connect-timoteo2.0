import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/lib/auth";
import { ACADEMIC_LEVELS } from "@/lib/academic-levels";
import { ProfilePhotoEditor } from "@/components/profile-avatar";
import { SignOutControl } from "@/components/sign-out";

export function StudentProfile() {
  const { user, ready } = useUser();
  const [name, setName] = useState("");
  const [academicLevel, setAcademicLevel] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!ready || !user) return;
    supabase
      .from("profiles")
      .select("display_name, academic_level")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) toast.error("Não foi possível carregar o perfil.");
        setName(
          data?.display_name ??
            user.user_metadata["display_name"] ??
            user.user_metadata["full_name"] ??
            "",
        );
        setAcademicLevel(data?.academic_level ?? "");
        setLoading(false);
      });
  }, [ready, user]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .upsert({ id: user.id, display_name: name.trim(), academic_level: academicLevel });
    setSaving(false);
    if (error) toast.error("Não foi possível guardar o perfil.");
    else toast.success("Perfil atualizado.");
  }

  if (loading) return <div className="h-40 animate-pulse rounded-lg bg-muted" />;

  return (
    <div className="space-y-4">
      <ProfilePhotoEditor />
      <form onSubmit={save} className="surface p-6">
        <div className="mb-5">
          <div className="eyebrow">O teu perfil</div>
          <h2 className="mt-1 font-display text-xl font-bold">Informações académicas</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">
            Nome
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 font-normal"
            />
          </label>
          <label className="text-sm font-semibold">
            Nível académico
            <select
              required
              value={academicLevel}
              onChange={(e) => setAcademicLevel(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 font-normal"
            >
              <option value="" disabled>
                Escolhe o teu nível
              </option>
              {ACADEMIC_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-4 text-sm text-muted-foreground">Email: {user?.email}</div>
        <Button type="submit" disabled={saving} className="mt-5">
          {saving ? "A guardar…" : "Guardar alterações"}
        </Button>
      </form>
      <div className="surface flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <h2 className="font-semibold">Acesso à conta</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Termina sessão para entrar com outra conta.
          </p>
        </div>
        <SignOutControl />
      </div>
    </div>
  );
}
