// File picker accept is a hint and does not reject drag-and-drop input.
export function partitionEvidenceUpload<T extends { type: string }>(files: ArrayLike<T>, accept: string) {
  const allowed = new Set(accept.split(',').map((type) => type.trim().toLowerCase()))
  const items = Array.from(files)
  const accepted = items.filter((file) => file.type && allowed.has(file.type.toLowerCase()))
  return { accepted, rejected: items.length - accepted.length }
}
