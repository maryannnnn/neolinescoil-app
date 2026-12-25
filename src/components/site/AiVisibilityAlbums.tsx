import { ScreenshotCarousel } from '@/components/site/ScreenshotCarousel'
import { JEEP_PART_AI_ALBUMS, JEEP_PART_AI_INTRO } from '@/lib/jeepart-ai-visibility'

export function AiVisibilityAlbums() {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
        AI Visibility — результаты присутствия Jeepart в AI-платформах
      </h2>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">{JEEP_PART_AI_INTRO}</p>
      <div className="mt-10 space-y-12">
        {JEEP_PART_AI_ALBUMS.map((album) => (
          <div key={album.id}>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">{album.title}</h3>
            <ScreenshotCarousel urls={[...album.urls]} label={album.title} />
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{album.caption}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
