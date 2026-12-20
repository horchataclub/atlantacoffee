// "38 N. Avondale Rd, Avondale Estates, GA 30002" -> ["38 N. Avondale Rd", "Avondale Estates, GA 30002"]
export function splitAddress(address) {
  if (!address) return ["", ""];
  const idx = address.indexOf(",");
  if (idx === -1) return [address, ""];
  return [address.slice(0, idx).trim(), address.slice(idx + 1).trim()];
}
