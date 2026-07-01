export function buildPublicUrl(path: string) {
  return `${window.location.origin}${window.location.pathname}${path}`;
}

export function shareOnWhatsapp(text: string, url: string) {
  return `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`;
}
