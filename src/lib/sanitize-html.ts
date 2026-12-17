export function sanitizeWpHtml(html: string) {
  if (!html) return ''
  return html
    .replace(/<!--\s*\/?wp:[^>]*-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/\son\w+='[^']*'/gi, '')
    .replace(/\[contact-form-7[^\]]*\]/gi, '')
    .replace(/\[\/?[a-z0-9_-]+[^\]]*\]/gi, '')
    .replace(/https?:\/\/(?:www\.)?neolines\.co\.il\/wp-content\/uploads\//gi, '/media/wp/')
    .replace(/\/wp-content\/uploads\//gi, '/media/wp/')
    .trim()
}

export function extractH1(html: string, fallback: string) {
  const match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
  if (!match) return fallback
  return match[1].replace(/<[^>]+>/g, '').trim() || fallback
}

export function yoastPlain(value: string) {
  return (value || '').replace(/%%[^%]+%%/g, '').replace(/\s+/g, ' ').trim()
}
