import fs from 'fs'

const srcPath =
  'C:/Отец/Мои Документы/Rabota/Личные/neolines.co.il/Next_React_Versel/Maket Design/neolines_next_js_architecture_prototype.tsx'
const src = fs.readFileSync(srcPath, 'utf8')
const appStart = src.indexOf('export default function App()')
if (appStart < 0) {
  console.error('App not found')
  process.exit(1)
}

let app = src.slice(appStart)
app = app.replace(
  'export default function App() {',
  'export function HomePage({ locale }: { locale: Locale }) {',
)
app = app.replace("  const [lang, setLang] = useState('ru');\n", '')
app = app.replace('  const t = CONTENT[lang];', '  const t = CONTENT[locale];')
app = app.replace(
  `  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);`,
  `  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = locale;
  }, [locale, t.dir]);`,
)
app = app.replace('onClick={() => setLang(code)}', 'onClick={() => router.push(`/${code}`)}')
app = app.replace('lang === code', 'locale === code')
app = app.replace(
  `  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };`,
  `  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          url: formData.url,
          contact: formData.contact,
          goal: t.modal.goals[formData.goal],
          locale,
        }),
      });
    } catch {
      // still show success locally if CMS is not yet seeded
    }
    setFormSubmitted(true);
  };`,
)
app = app.replace(
  'const [selectedCase, setSelectedCase] = useState(null);',
  'const [selectedCase, setSelectedCase] = useState<SiteContent["cases"]["items"][number] | null>(null);',
)
app = app.replace(
  `              const IconMap = {
                web: Code2,
                geo: Sparkles,
                seo: Search,
                ppc: LineChart,
                data: Database
              };
              const IconComponent = IconMap[item.id] || Layers;`,
  `              const IconMap: Record<string, typeof Layers> = {
                web: Code2,
                geo: Sparkles,
                seo: Search,
                ppc: LineChart,
                data: Database
              };
              const IconComponent = IconMap[item.id] || Layers;`,
)
app = app.replace(
  `<span>{t.footer.rights}</span>`,
  `<Link href={\`/\${locale}/privacy\`} className="hover:text-white">{t.footer.privacy}</Link>
              <Link href={\`/\${locale}/accessibility\`} className="hover:text-white">{t.footer.accessibility}</Link>
              <span>{t.footer.rights}</span>`,
)

const header = `'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  LineChart,
  MessageSquare,
  Phone,
  Search,
  Send,
  Sparkles,
  Star,
  Terminal,
  X,
  Zap,
  Accessibility,
  Menu,
} from 'lucide-react'

import { CONTENT, type SiteContent } from '@/i18n/content'
import { type Locale } from '@/i18n/config'

`

const out = header + app.replace('export function HomePage', 'export function HomePage')
// inject router hook after state
const injected = out.replace(
  '  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);',
  `  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();`,
)

fs.mkdirSync('src/components/site', { recursive: true })
fs.writeFileSync('src/components/site/HomePage.tsx', injected, 'utf8')
console.log('wrote HomePage.tsx', fs.statSync('src/components/site/HomePage.tsx').size)
