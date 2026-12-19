// Portal-facing advertised limits use decimal KB; "under" excludes equality.
export function isUnderUploadLimit(bytes, targetKb) {
  return bytes < targetKb * 1000;
}
