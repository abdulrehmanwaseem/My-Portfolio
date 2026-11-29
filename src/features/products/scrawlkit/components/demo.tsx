const demos = [
  { id: "ink-match-cut", name: "Ink Match Cut" },
  { id: "journal-quote", name: "Journal Quote" },
  { id: "sticky-checklist", name: "Sticky Checklist" },
  { id: "tally-poll", name: "Tally Poll" },
];

// Followed links to the clean URLs, with the referrer kept, the same as in
// src/lib/external-link-options.ts. There is no template count to keep current.
const SITE = "https://scrawlkit.com";

const more = [
  {
    title: "More templates",
    links: [
      { path: "/templates/this-vs-that", name: "This vs That" },
      { path: "/templates/timeline", name: "Timeline" },
      { path: "/templates/passed-notes", name: "Passed Notes" },
      { path: "/templates/mark-the-date", name: "Mark the Date" },
      { path: "/templates/napkin-chart", name: "Napkin Chart" },
      { path: "/templates/subscribe-stamp", name: "Subscribe Stamp" },
    ],
  },
  {
    title: "Free tools, no sign-up",
    links: [
      { path: "/tools/tiktok-safe-zone", name: "TikTok safe zone" },
      { path: "/tools/reels-safe-zone", name: "Reels safe zone" },
      { path: "/tools/shorts-safe-zone", name: "Shorts safe zone" },
      { path: "/tools/safe-zone-template", name: "All-in-one safe zone" },
      { path: "/free/hand-drawn-arrows", name: "Hand-drawn arrows" },
      { path: "/free/hand-drawn-circles", name: "Hand-drawn circles" },
    ],
  },
];

function PageLink({ path, name }: { path: string; name: string }) {
  return (
    <a
      href={SITE + path}
      target="_blank"
      rel="noopener"
      className="underline underline-offset-4 hover:text-primary"
    >
      {name}
    </a>
  );
}

// Four of the templates, rendered by Scrawlkit itself. Muted and looping,
// the way they would sit in a feed.
export function ScrawlkitDemo() {
  return (
    <section id="demo" className="border-y bg-muted/30 py-20">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          Four of the templates
        </h2>
        <p className="mb-12 text-lg text-muted-foreground">
          Each one is a real render from scrawlkit.com. The words come from a
          short form; the drawing is the template&apos;s job.
        </p>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {demos.map((demo) => (
            <figure key={demo.id} className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-xl border bg-background shadow-lg">
                <video
                  className="aspect-9/16 w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={`/images/products/scrawlkit/${demo.id}.jpg`}
                  aria-label={`${demo.name} demo`}
                >
                  <source
                    src={`/video/scrawlkit/${demo.id}.mp4`}
                    type="video/mp4"
                  />
                </video>
              </div>
              <figcaption className="text-sm font-medium">
                <PageLink path={`/templates/${demo.id}`} name={demo.name} />
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {more.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 font-semibold">{group.title}</h3>
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <PageLink {...link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
