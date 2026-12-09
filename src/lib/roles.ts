import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/lib/auth";

export type Role = "admin" | "teacher" | "student";
export type TeacherStatus = "pending" | "approved" | "rejected" | null;

// Reads the caller's own roles (RLS limits rows to the caller). UI hints only;
// privileged actions are re-checked in the database (has_role).
export function useRoles() {
  const { user, ready } = useUser();
  const [roles, setRoles] = useState<Role[]>([]);
  const [teacherStatus, setTeacherStatus] = useState<TeacherStatus>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      setRoles([]);
      setTeacherStatus(null);
      setLoaded(true);
      return;
    }
    let alive = true;
    (async () => {
      const [r, a] = await Promise.all([
        supabase.from("user_roles").select("role").eq("user_id", user.id),
        supabase.from("teacher_applications").select("status").eq("user_id", user.id).maybeSingle(),
      ]);
      if (!alive) return;
      setRoles((r.data ?? []).map((x) => x.role as Role));
      setTeacherStatus((a.data?.status as TeacherStatus) ?? null);
      setLoaded(true);
    })();
    return () => {
      alive = false;
    };
  }, [user, ready]);

  return {
    roles,
    teacherStatus,
    loaded,
    isAdmin: roles.includes("admin"),
    isTeacher: roles.includes("teacher"),
  };
}
