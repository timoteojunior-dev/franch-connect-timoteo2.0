export const MAX_PROFILE_PHOTO_BYTES = 5 * 1024 * 1024;

export function detectProfilePhotoType(
  bytes: Uint8Array,
): "image/jpeg" | "image/png" | "image/webp" | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)
    return "image/jpeg";
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  )
    return "image/png";
  if (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  )
    return "image/webp";
  return null;
}

export function isAllowedProfilePhoto(file: { type: string; size: number }, bytes: Uint8Array) {
  const detectedType = detectProfilePhotoType(bytes);
  return (
    file.size > 0 &&
    file.size <= MAX_PROFILE_PHOTO_BYTES &&
    detectedType !== null &&
    detectedType === file.type
  );
}
