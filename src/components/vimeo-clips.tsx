const CLIPS = [
  { id: "1251775230", title: "Emoji Old Masters: The Starry Night, zoom reveal" },
  { id: "1251775231", title: "Emoji Old Masters: The Great Wave, zoom reveal" },
] as const;

export function VimeoClips() {
  return (
    <section aria-labelledby="zoom-reveals-heading" className="mt-10">
      <h2 id="zoom-reveals-heading" className="text-xl font-bold text-fg">Zoom reveals</h2>
      <p className="mt-2 max-w-xl text-sm text-muted">
        Each clip starts on a single emoji and pulls back until the whole painting appears. The mosaics are made with generative AI, using Twemoji glyphs.
      </p>
      <div className="mt-4 grid max-w-2xl justify-items-center gap-4 sm:grid-cols-2">
        {CLIPS.map((c) => (
          <figure key={c.id} className="w-full max-w-xs overflow-hidden rounded-xl bg-surface">
            <div className="relative aspect-[9/16] w-full">
              <iframe
                src={"https://player.vimeo.com/video/" + c.id + "?dnt=1"}
                title={c.title}
                loading="lazy"
                allow="fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <figcaption className="p-3 text-sm text-muted">{c.title.replace("Emoji Old Masters: ", "")}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
