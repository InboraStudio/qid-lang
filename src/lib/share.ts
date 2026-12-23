/** Text in an address: a program travels in the part after #, which is never sent to a server. */
export function pack(text: string): string {
  let s = "";
  new TextEncoder().encode(text).forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function unpack(text: string): string | null {
  try {
    const s = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
    return new TextDecoder().decode(Uint8Array.from(s, (c) => c.charCodeAt(0)));
  } catch {
    return null;
  }
}
