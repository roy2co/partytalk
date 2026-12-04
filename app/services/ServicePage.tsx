import type { Metadata } from "next";
import { POSTS } from "../blog/posts";
import ContactLink from "../components/ContactLink";
import type { Service } from "./data";

const SITE_URL = "https://partytalk.co.il";
const WHATSAPP = "972542691416";
const GOOGLE_PROFILE = "https://www.google.com/maps?cid=13555119694364102989";
const MIT4MIT = "https://www.mit4mit.co.il/biz/105426";
const REVIEW_IMAGES = [1, 3, 4, 5].map((n) => `/reviews/review-${n}.webp`);

export function serviceMetadata(s: Service): Metadata {
  return {
    title: s.metaTitle,
    description: s.description,
    keywords: s.keywords.join(", "),
    alternates: { canonical: s.path },
    openGraph: {
      title: s.metaTitle,
      description: s.description,
      url: `${SITE_URL}${s.path}`,
      type: "website",
      locale: "he_IL",
    },
  };
}

function videoSrc(v: NonNullable<Service["video"]>) {
  if (v.vimeo) return `https://player.vimeo.com/video/${v.vimeo.id}?h=${v.vimeo.hash}`;
  return `https://www.youtube-nocookie.com/embed/${v.youtube}`;
}

const goldBtn =
  "inline-flex items-center justify-center bg-gradient-to-b from-brand-gold-light to-brand-gold text-brand-ink border border-brand-red/40 px-7 py-3.5 rounded-full font-bold transition-all hover:brightness-105 hover:shadow-[0_0_24px_rgba(200,16,46,0.35)]";
const waBtn =
  "inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-7 py-3.5 rounded-full font-bold transition-all";

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center mb-10">
      <span className="text-brand-gold text-sm font-bold tracking-[0.3em] -me-[0.3em]">{kicker}</span>
      <h2 className="font-display text-3xl md:text-4xl text-white mt-3 leading-tight">{title}</h2>
    </div>
  );
}

export default function ServicePage({ service: s }: { service: Service }) {
  const related = POSTS.filter((p) => p.topic === s.blogTopic)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.kicker,
      serviceType: s.kicker,
      description: s.description,
      url: `${SITE_URL}${s.path}`,
      areaServed: { "@type": "Country", name: "ישראל" },
      provider: {
        "@type": "Organization",
        name: "PartyTalk",
        alternateName: ["פארטי טוק", "פארטיטוק"],
        url: SITE_URL,
        sameAs: ["https://www.instagram.com/partytalk_events/", GOOGLE_PROFILE],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "דף הבית", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: s.kicker, item: `${SITE_URL}${s.path}` },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-brand-ink text-white" dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Header */}
      <header className="border-b border-white/10 py-4 px-4 sticky top-0 bg-brand-ink/85 backdrop-blur-xl z-20">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <a href="/">
            <img src="/logo-tight.webp" alt="PartyTalk" className="h-10 w-auto" width={736} height={444} />
          </a>
          <nav className="flex items-center gap-5 text-sm text-gray-300">
            <a href="/blog/" className="hover:text-brand-gold transition-colors">בלוג</a>
            <a href="/#contact" className="hover:text-brand-gold transition-colors">צור קשר</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden grain">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 55% 60% at 50% 0%, rgba(201,168,76,0.45) 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 pt-12 md:pt-16 pb-12 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div className="text-center md:text-right">
            <nav className="text-xs text-gray-500 mb-5" aria-label="breadcrumb">
              <a href="/" className="hover:text-brand-gold transition-colors">דף הבית</a>
              <span className="mx-2">/</span>
              <span>{s.kicker}</span>
            </nav>
            <span className="text-brand-gold text-sm font-bold tracking-[0.3em] -me-[0.3em]">{s.kicker}</span>
            <h1 className="font-display text-4xl md:text-5xl text-white leading-tight mt-4 mb-5">{s.h1}</h1>
            <p className="text-lg md:text-xl text-brand-gold-light leading-relaxed mb-8">{s.lead}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <ContactLink href={`https://wa.me/${WHATSAPP}`} method="whatsapp" className={waBtn}>
                שלחו הודעה בוואטסאפ
              </ContactLink>
              <a href="/#contact" className={goldBtn}>בדיקת תאריך פנוי</a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 justify-center md:justify-start text-sm text-gray-400">
              <a href={MIT4MIT} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold">
                ⭐ 96 מתוך 100 ב-mit4mit
              </a>
              <a href={GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold">
                ⭐ 5.0 בגוגל
              </a>
            </div>
          </div>

          {/* Vertical video, or photo when there is no video */}
          {s.video ? (
          <figure className="mx-auto w-[260px] md:w-[300px]">
            <div className="rounded-3xl p-[1.5px] bg-gradient-to-br from-brand-gold/80 via-white/10 to-brand-gold/40 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <div className="rounded-3xl overflow-hidden bg-black" style={{ aspectRatio: "9/16" }}>
                <iframe
                  src={videoSrc(s.video)}
                  title={s.video.title}
                  className="w-full h-full"
                  loading="lazy"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
            <figcaption className="text-center text-sm text-gray-400 mt-3">{s.video.title}</figcaption>
          </figure>
          ) : s.heroImage ? (
          <figure className="mx-auto w-[260px] md:w-[300px]">
            <div className="rounded-3xl p-[1.5px] bg-gradient-to-br from-brand-gold/80 via-white/10 to-brand-gold/40 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <img src={s.heroImage.src} alt={s.heroImage.alt} className="w-full rounded-3xl block" />
            </div>
            <figcaption className="text-center text-sm text-gray-400 mt-3">{s.heroImage.caption}</figcaption>
          </figure>
          ) : null}
        </div>
      </section>

      <main>
        {/* Intro */}
        <section className="max-w-3xl mx-auto px-4 py-10">
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed text-center">{s.intro}</p>
        </section>

        {/* How it works */}
        <section className="relative py-14 md:py-20 bg-brand-coal">
          <div className="absolute top-0 inset-x-0 gold-hairline" />
          <div className="max-w-5xl mx-auto px-4">
            <SectionTitle kicker="איך זה עובד" title="שלושה שלבים, ומזכרת לכל החיים" />
            <ol className="grid gap-6 md:grid-cols-3">
              {s.steps.map((step, i) => (
                <li key={i} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 text-center">
                  <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-gold font-display text-xl text-brand-gold">
                    {i + 1}
                  </span>
                  <h3 className="font-display text-xl text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why */}
        <section className="py-14 md:py-20">
          <div className="max-w-3xl mx-auto px-4">
            <SectionTitle kicker="למה PartyTalk" title={s.whyTitle} />
            <ul className="space-y-4">
              {s.why.map((w, i) => (
                <li key={i} className="flex gap-4 items-start rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
                  <span className="text-gray-200 text-lg leading-relaxed">{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Reviews */}
        {!s.hideReviews && (
        <section className="relative py-14 md:py-20 bg-brand-coal">
          <div className="absolute top-0 inset-x-0 gold-hairline" />
          <div className="max-w-5xl mx-auto px-4">
            <SectionTitle kicker="ביקורות" title={s.reviewsTitle} />
            <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
              {REVIEW_IMAGES.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt="ביקורת של לקוחות על PartyTalk"
                  loading="lazy"
                  className="w-full rounded-2xl border border-white/10"
                />
              ))}
            </div>
            <p className="text-center mt-8 text-gray-400">
              <a href={MIT4MIT} target="_blank" rel="noopener noreferrer" className="text-brand-gold-light underline underline-offset-4">
                כל הביקורות ב-mit4mit
              </a>
              <span className="mx-3">·</span>
              <a href={GOOGLE_PROFILE} target="_blank" rel="noopener noreferrer" className="text-brand-gold-light underline underline-offset-4">
                הביקורות שלנו בגוגל
              </a>
            </p>
          </div>
        </section>
        )}

        {/* Guides from the blog */}
        {related.length > 0 && (
          <section className="py-14 md:py-20">
            <div className="max-w-5xl mx-auto px-4">
              <SectionTitle kicker="מהבלוג" title={s.guidesTitle} />
              <div className="grid gap-5 md:grid-cols-3">
                {related.map((p) => (
                  <a
                    key={p.slug}
                    href={`/blog/${p.slug}/`}
                    className="group rounded-2xl overflow-hidden border border-white/10 hover:border-brand-gold/60 bg-brand-coal transition-colors"
                  >
                    <img src={p.coverImage} alt={p.coverAlt} loading="lazy" className="w-full aspect-[16/10] object-cover" />
                    <span className="block p-4 text-gray-200 leading-snug group-hover:text-brand-gold-light transition-colors">
                      {p.title}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="relative py-14 md:py-20 bg-brand-coal">
          <div className="absolute top-0 inset-x-0 gold-hairline" />
          <div className="max-w-3xl mx-auto px-4">
            <SectionTitle kicker="שאלות נפוצות" title="כל מה ששואלים אותנו" />
            <div className="space-y-3">
              {s.faqs.map((f, i) => (
                <details key={i} className="group rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 open:border-brand-gold/50">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-lg text-white">
                    <h3>{f.q}</h3>
                    <span className="text-brand-gold text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-gray-300 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-3xl mx-auto px-4 py-16">
          <div className="rounded-3xl p-[1.5px] bg-gradient-to-br from-brand-gold/70 via-white/10 to-brand-gold/30">
            <div className="rounded-3xl bg-brand-coal p-8 md:p-10 text-center">
              <h2 className="font-display text-2xl md:text-3xl text-white mb-3">{s.ctaTitle}</h2>
              <p className="text-gray-400 mb-6 max-w-xl mx-auto leading-relaxed">{s.ctaText}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <ContactLink href={`https://wa.me/${WHATSAPP}`} method="whatsapp" className={waBtn}>
                  שלחו הודעה בוואטסאפ
                </ContactLink>
                <a href="/#contact" className={goldBtn}>השאירו פרטים</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating WhatsApp */}
      <ContactLink
        href={`https://wa.me/${WHATSAPP}`}
        method="whatsapp"
        className="fixed left-4 bottom-6 z-50 h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl flex items-center justify-center text-white text-2xl"
      >
        <span aria-label="שלחו לנו הודעה בוואטסאפ">💬</span>
      </ContactLink>
    </div>
  );
}
