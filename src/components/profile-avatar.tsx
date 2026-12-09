import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import { Camera, ImagePlus, Pencil, Trash2, Upload, UserRound } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/lib/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  detectProfilePhotoType,
  isAllowedProfilePhoto,
  MAX_PROFILE_PHOTO_BYTES,
} from "@/lib/profile-photo-validation";

const BUCKET = "profile-photos";
const PHOTO_REFRESH_MS = 45 * 60 * 1000;

type ProfileAvatarState = {
  userId: string | null;
  name: string;
  photoUrl: string | null;
  refresh: () => Promise<void>;
};

const ProfileAvatarContext = createContext<ProfileAvatarState | null>(null);

function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return words
    .slice(0, 2)
    .map((word) => word[0]?.toLocaleUpperCase() ?? "")
    .join("");
}

export function ProfilePhotoProvider({ children }: { children: ReactNode }) {
  const { user } = useUser();
  const [userId, setUserId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);

  const refresh = useCallback(async () => {
    if (!user) {
      setUserId(null);
      setName("");
      setPhotoUrl(null);
      return;
    }
    setUserId(user.id);
    const { data, error } = await supabase
      .from("profiles")
      .select("display_name, avatar_path")
      .eq("id", user.id)
      .maybeSingle();
    if (error) {
      setPhotoUrl(null);
      return;
    }
    const nextName =
      data?.display_name?.trim() ||
      user.user_metadata["display_name"] ||
      user.user_metadata["full_name"] ||
      user.email?.split("@")[0] ||
      "Estudante";
    setName(nextName);
    if (!data?.avatar_path) {
      setPhotoUrl(null);
      return;
    }
    const { data: signed, error: signedError } = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(data.avatar_path, 60 * 60);
    setPhotoUrl(signedError ? null : signed.signedUrl);
  }, [user]);

  useEffect(() => {
    let alive = true;
    if (!user) {
      setUserId(null);
      setName("");
      setPhotoUrl(null);
      return;
    }
    setUserId(user.id);
    setPhotoUrl(null);
    setName(
      user.user_metadata["display_name"] ||
        user.user_metadata["full_name"] ||
        user.email?.split("@")[0] ||
        "Estudante",
    );
    const load = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("display_name, avatar_path")
        .eq("id", user.id)
        .maybeSingle();
      if (!alive) return;
      if (error) {
        setPhotoUrl(null);
        return;
      }
      const nextName =
        data?.display_name?.trim() ||
        user.user_metadata["display_name"] ||
        user.user_metadata["full_name"] ||
        user.email?.split("@")[0] ||
        "Estudante";
      setName(nextName);
      if (!data?.avatar_path) {
        setPhotoUrl(null);
        return;
      }
      const { data: signed, error: signedError } = await supabase.storage
        .from(BUCKET)
        .createSignedUrl(data.avatar_path, 60 * 60);
      if (alive) setPhotoUrl(signedError ? null : signed.signedUrl);
    };
    void load();
    const refreshTimer = window.setInterval(
      () => setRevision((value) => value + 1),
      PHOTO_REFRESH_MS,
    );
    return () => {
      alive = false;
      window.clearInterval(refreshTimer);
    };
  }, [user, revision]);

  const value = useMemo(
    () => ({ userId, name, photoUrl, refresh }),
    [userId, name, photoUrl, refresh],
  );
  return <ProfileAvatarContext.Provider value={value}>{children}</ProfileAvatarContext.Provider>;
}

export function useProfileAvatar() {
  const context = useContext(ProfileAvatarContext);
  if (!context) throw new Error("ProfilePhotoProvider is required");
  const { user } = useUser();
  const sameAccount = context.userId !== null && context.userId === user?.id;
  return {
    ...context,
    name: sameAccount ? context.name : "",
    photoUrl: sameAccount ? context.photoUrl : null,
  };
}

export function ProfileAvatar({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const { name, photoUrl } = useProfileAvatar();
  const sizeClass = size === "sm" ? "size-8" : size === "lg" ? "size-24" : "size-10";
  return (
    <Avatar className={`${sizeClass} shrink-0 ring-2 ring-background`}>
      <AvatarImage
        src={photoUrl ?? undefined}
        alt={name ? `Fotografia de ${name}` : "Fotografia de perfil"}
      />
      <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
        {initials(name) || <UserRound className="size-1/2" />}
      </AvatarFallback>
    </Avatar>
  );
}

export function ProfilePhotoEditor() {
  const { user } = useUser();
  const { name, photoUrl, refresh } = useProfileAvatar();
  const fileInput = useRef<HTMLInputElement>(null);
  const cameraInput = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<{ file: File; url: string } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [focus, setFocus] = useState(50);
  const [busy, setBusy] = useState(false);

  useEffect(
    () => () => {
      if (selected) URL.revokeObjectURL(selected.url);
    },
    [selected],
  );

  async function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    if (file.size > MAX_PROFILE_PHOTO_BYTES) {
      toast.error("A fotografia deve ter no máximo 5 MB.");
      return;
    }
    const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    if (!detectProfilePhotoType(bytes) || !isAllowedProfilePhoto(file, bytes)) {
      toast.error("Escolhe uma fotografia JPG, PNG ou WebP válida.");
      return;
    }
    try {
      const bitmap = await createImageBitmap(file);
      const validDimensions = bitmap.width > 0 && bitmap.height > 0;
      bitmap.close();
      if (!validDimensions) throw new Error("Imagem inválida");
    } catch {
      toast.error("Não foi possível abrir esta imagem.");
      return;
    }
    setSelected({ file, url: URL.createObjectURL(file) });
    setZoom(1);
    setFocus(50);
    setOpen(true);
  }

  async function savePhoto() {
    if (!user || !selected || busy) return;
    setBusy(true);
    let uploadedPath: string | null = null;
    try {
      const bitmap = await createImageBitmap(selected.file);
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Não foi possível preparar a fotografia.");
      const scale = Math.max(512 / bitmap.width, 512 / bitmap.height) * zoom;
      const width = bitmap.width * scale;
      const height = bitmap.height * scale;
      context.drawImage(bitmap, (512 - width) / 2, (512 - height) * (focus / 100), width, height);
      bitmap.close();
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob(
          (result) =>
            result ? resolve(result) : reject(new Error("Não foi possível recortar a fotografia.")),
          "image/jpeg",
          0.9,
        ),
      );
      const path = `${user.id}/${crypto.randomUUID()}.jpg`;
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, blob, { contentType: "image/jpeg", upsert: false });
      if (uploadError) throw uploadError;
      uploadedPath = path;
      const { data: oldProfile } = await supabase
        .from("profiles")
        .select("avatar_path")
        .eq("id", user.id)
        .maybeSingle();
      const { error: profileError } = await supabase
        .from("profiles")
        .upsert({ id: user.id, avatar_path: path });
      if (profileError) throw profileError;
      if (oldProfile?.avatar_path)
        void supabase.storage.from(BUCKET).remove([oldProfile.avatar_path]);
      await refresh();
      setOpen(false);
      setSelected(null);
      toast.success("Fotografia de perfil atualizada.");
    } catch {
      if (uploadedPath) void supabase.storage.from(BUCKET).remove([uploadedPath]);
      toast.error("Não foi possível guardar a fotografia. Tenta novamente.");
    } finally {
      setBusy(false);
    }
  }

  async function removePhoto() {
    if (!user || busy) return;
    setBusy(true);
    const { data: profile, error: readError } = await supabase
      .from("profiles")
      .select("avatar_path")
      .eq("id", user.id)
      .maybeSingle();
    if (readError) {
      toast.error("Não foi possível remover a fotografia.");
      setBusy(false);
      return;
    }
    const { error } = await supabase
      .from("profiles")
      .update({ avatar_path: null })
      .eq("id", user.id);
    if (error) {
      toast.error("Não foi possível remover a fotografia.");
    } else {
      if (profile?.avatar_path) await supabase.storage.from(BUCKET).remove([profile.avatar_path]);
      await refresh();
      toast.success("Fotografia removida.");
    }
    setBusy(false);
  }

  return (
    <section className="surface p-5 sm:p-6">
      <div className="flex min-w-0 items-center gap-4">
        <div className="relative shrink-0">
          <ProfileAvatar size="lg" />
          <span
            className="absolute bottom-0 right-0 grid size-8 place-items-center rounded-full border-2 border-card bg-primary text-primary-foreground"
            aria-hidden
          >
            <Pencil className="size-3.5" />
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-display text-lg font-bold">Fotografia de perfil</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {name || "A tua fotografia aparece no teu perfil."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              className="min-h-11"
              onClick={() => fileInput.current?.click()}
            >
              <ImagePlus />
              {photoUrl ? "Alterar fotografia" : "Adicionar fotografia de perfil"}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="min-h-11"
              onClick={() => cameraInput.current?.click()}
            >
              <Camera />
              Câmara
            </Button>
            {photoUrl && (
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="size-11"
                aria-label="Remover fotografia de perfil"
                title="Remover fotografia"
                disabled={busy}
                onClick={() => void removePhoto()}
              >
                <Trash2 />
              </Button>
            )}
          </div>
        </div>
      </div>
      <input
        ref={fileInput}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(event) => void chooseFile(event)}
      />
      <input
        ref={cameraInput}
        type="file"
        accept="image/*"
        capture="user"
        className="sr-only"
        onChange={(event) => void chooseFile(event)}
      />
      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (!busy) {
            setOpen(next);
            if (!next) setSelected(null);
          }
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Ajustar fotografia</DialogTitle>
            <DialogDescription>
              Escolhe o enquadramento que será usado no teu perfil.
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="mx-auto grid size-56 place-items-center overflow-hidden rounded-full bg-muted ring-4 ring-primary/10 sm:size-64">
              <img
                src={selected.url}
                alt="Pré-visualização da fotografia recortada"
                className="size-full object-cover"
                style={{
                  objectPosition: `50% ${focus}%`,
                  transform: `scale(${zoom})`,
                  transformOrigin: `50% ${focus}%`,
                }}
              />
            </div>
          )}
          <label className="grid gap-2 text-sm font-medium">
            Zoom
            <input
              type="range"
              min="1"
              max="2.5"
              step="0.05"
              value={zoom}
              onChange={(event) => setZoom(Number(event.target.value))}
              aria-label="Ajustar zoom da fotografia"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Enquadramento vertical
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={focus}
              onChange={(event) => setFocus(Number(event.target.value))}
              aria-label="Ajustar enquadramento vertical"
            />
          </label>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              disabled={busy}
              onClick={() => {
                setOpen(false);
                setSelected(null);
              }}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              className="min-h-11"
              disabled={busy || !selected}
              onClick={() => void savePhoto()}
            >
              <Upload />
              {busy ? "A guardar…" : "Guardar fotografia"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
