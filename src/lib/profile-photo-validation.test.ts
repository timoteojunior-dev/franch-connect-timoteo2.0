import { describe, expect, it } from "vitest";
import { isAllowedProfilePhoto, MAX_PROFILE_PHOTO_BYTES } from "./profile-photo-validation";

const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0x01]);
const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const webp = new Uint8Array([
  0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
]);

describe("validação das fotografias de perfil", () => {
  it("aceita JPG, PNG e WebP com assinatura real correspondente", () => {
    expect(isAllowedProfilePhoto({ type: "image/jpeg", size: 12 }, jpeg)).toBe(true);
    expect(isAllowedProfilePhoto({ type: "image/png", size: 12 }, png)).toBe(true);
    expect(isAllowedProfilePhoto({ type: "image/webp", size: 12 }, webp)).toBe(true);
  });

  it("rejeita formatos não permitidos e tipos falsificados", () => {
    expect(
      isAllowedProfilePhoto(
        { type: "image/svg+xml", size: 12 },
        new Uint8Array([0x3c, 0x73, 0x76, 0x67]),
      ),
    ).toBe(false);
    expect(isAllowedProfilePhoto({ type: "image/png", size: 12 }, jpeg)).toBe(false);
  });

  it("aceita até 5 MB e rejeita ficheiros maiores ou vazios", () => {
    expect(isAllowedProfilePhoto({ type: "image/jpeg", size: MAX_PROFILE_PHOTO_BYTES }, jpeg)).toBe(
      true,
    );
    expect(
      isAllowedProfilePhoto({ type: "image/jpeg", size: MAX_PROFILE_PHOTO_BYTES + 1 }, jpeg),
    ).toBe(false);
    expect(isAllowedProfilePhoto({ type: "image/jpeg", size: 0 }, jpeg)).toBe(false);
  });
});
