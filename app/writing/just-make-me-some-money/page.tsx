import { Instrument_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { typeset } from "@/lib/inline";
import { JUST_MAKE_ME_SOME_MONEY } from "@/lib/stories/just-make-me-some-money";

// Free-to-read page for one story, shared from LinkedIn. Deliberately
// hidden: not linked from /writing, not in the sitemap, and noindex, so it
// only reaches people who are sent the link. Uses the Writing page's dark
// theme (.gd-writing-page) and its type and spacing.

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const TITLE = "Just make me some money";
const COLLECTION_URL = "https://www.amazon.co.uk/dp/B0HL6F3D81";
const COLLECTION_COVER =
  "https://a.storyblok.com/f/293499980291459/1600x2560/775d77d848/if-i-told-you-this-was-the-future-kindle-cover.jpg";

const base = pageMetadata({
  title: `${TITLE} | Ganda`,
  description:
    "A short story by Tony Goff-Yu about a business owner who replaces his staff with AI.",
  path: "/writing/just-make-me-some-money",
  noindex: true,
});

// Its own share image (title and the cover's bone), so the LinkedIn card
// shows the story rather than the site's default image.
const SHARE = "/share/just-make-me-some-money.png";

export const metadata: Metadata = {
  ...base,
  openGraph: {
    ...base.openGraph,
    images: [{ url: SHARE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { ...base.twitter, images: [SHARE] },
};

const labelStyle: React.CSSProperties = {
  fontSize: "var(--type-display)",
  fontWeight: 500,
  letterSpacing: "-0.006em",
  lineHeight: 1.15,
  color: "#ffffff",
  textWrap: "balance" as React.CSSProperties["textWrap"],
};

const bodyTextStyle: React.CSSProperties = {
  fontSize: "var(--type-body)",
  fontWeight: 300,
  lineHeight: 1.45,
  color: "#ffffff",
  textWrap: "pretty" as React.CSSProperties["textWrap"],
};

const linkStyle: React.CSSProperties = {
  ...bodyTextStyle,
  color: "inherit",
  textDecoration: "underline",
};

export default function JustMakeMeSomeMoneyPage() {
  return (
    <main
      id="main"
      className={`gd-writing-page ${instrumentSans.className}`}
      style={{ paddingBottom: "calc(144 * var(--u))" }}
    >
      {/* Title, in the same place and size as the Writing page's h1. */}
      <section>
        <div className="gd-container">
          <h1
            style={{
              marginTop: "calc(128 * var(--u))",
              marginBottom: "calc(128 * var(--u))",
              maxWidth: "calc(960 * var(--u))",
              fontSize: "var(--type-hero)",
              lineHeight: 1.2,
              letterSpacing: "-0.006em",
              fontWeight: 500,
              color: "#ffffff",
              textWrap: "balance" as React.CSSProperties["textWrap"],
            }}
          >
            {TITLE}
          </h1>
        </div>
      </section>

      {/* The story: byline in the label column, text in the content column,
          so it lines up with the story text on /writing. Parts are separated
          by space alone. */}
      <div className="gd-container">
        <div className="gd-split">
          <p style={labelStyle}>By Tony Goff-Yu</p>
          <article>
            {JUST_MAKE_ME_SOME_MONEY.map((part, partIndex) => (
              <div
                key={partIndex}
                style={{ marginTop: partIndex === 0 ? 0 : "calc(64 * var(--u))" }}
              >
                {part.map((para, i) => (
                  <p
                    key={i}
                    style={{ ...bodyTextStyle, marginTop: i === 0 ? 0 : "1.2em" }}
                  >
                    {typeset(para)}
                  </p>
                ))}
              </div>
            ))}
          </article>
        </div>
      </div>

      {/* After the story: the collection, and a way to say what you thought. */}
      <div className="gd-container" style={{ marginTop: "calc(144 * var(--u))" }}>
        <div className="gd-split">
          <h2 style={labelStyle}>Four more stories</h2>
          <div className="gd-story-row">
            <div className="gd-story-cover">
              <Image
                src={COLLECTION_COVER}
                alt="If I told you this was the future book cover"
                fill
                sizes="(max-width: 640px) 100vw, 22vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "calc(16 * var(--u))",
                maxWidth: "calc(576 * var(--u))",
              }}
            >
              <p style={bodyTextStyle}>
                {typeset(
                  "This story is one of five in If I told you this was the future, a collection about what happens when automation can do almost everything, but still needs a human.",
                )}
              </p>
              <a
                href={COLLECTION_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View If I told you this was the future on Amazon (opens in new tab)"
                style={{ ...linkStyle, alignSelf: "flex-start" }}
              >
                View on Amazon
              </a>
              <Link href="/writing" style={{ ...linkStyle, alignSelf: "flex-start" }}>
                Read about the stories
              </Link>
              <p style={{ ...bodyTextStyle, marginTop: "calc(16 * var(--u))" }}>
                If you enjoyed reading my stories or have anything to share,
                contact me at{" "}
                <a href="mailto:tony@gandalondon.com" style={linkStyle}>
                  tony@gandalondon.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
