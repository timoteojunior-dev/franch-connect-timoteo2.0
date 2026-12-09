import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { clearLocalProgress } from "@/lib/progress";
import { useUser } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

function useSessionSignOut() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useUser();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    if (busy) return false;
    setBusy(true);
    await queryClient.cancelQueries();
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Não foi possível terminar a sessão. Tenta novamente.");
      setBusy(false);
      return false;
    }
    queryClient.clear();
    clearLocalProgress(user?.id ?? null);
    toast.success("A sua sessão foi terminada com sucesso.");
    await navigate({ to: "/auth", replace: true });
    return true;
  }

  return { busy, signOut };
}

export function SignOutDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { busy, signOut } = useSessionSignOut();
  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (!busy) onOpenChange(next);
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Terminar sessão</AlertDialogTitle>
          <AlertDialogDescription>
            Tem a certeza de que pretende terminar a sessão?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={busy}>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            disabled={busy}
            onClick={(event) => {
              event.preventDefault();
              void signOut().then((ok) => {
                if (ok) onOpenChange(false);
              });
            }}
          >
            {busy ? "A terminar…" : "Sim, terminar sessão"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function SignOutControl() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        type="button"
        variant="ghost"
        className="min-h-11 justify-start text-destructive"
        onClick={() => setOpen(true)}
      >
        <LogOut />
        Terminar sessão
      </Button>
      <SignOutDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
