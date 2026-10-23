import { ArrowRight } from "lucide-react";

type Tile = {
  id: string;
  title: string;
  desc: string;
  img: string;
  tint: "dark" | "teal";
};

const TILES = {
  t01: {
    id: "01",
    title: "Read the privacy notice",
    desc: "Find the current notice for your context.",
    img: "/images/priv/1.png",
    tint: "dark",
  },
  t02: {
    id: "02",
    title: "Make a privacy request",
    desc: "Access, correct, delete or other applicable requests.",
    img: "/images/priv/2.png",
    tint: "dark",
  },
  t03: {
    id: "03",
    title: "Change preferences",
    desc: "Cookies, communications and supported choices.",
    img: "/images/priv/3.png",
    tint: "dark",
  },
  t04: {
    id: "04",
    title: "Manage account or profile data",
    desc: "Visibility, profile fields, account closure.",
    img: "/images/priv/4.png",
    tint: "dark",
  },
  t05: {
    id: "05",
    title: "Download records",
    desc: "Product and engagement record packages.",
    img: "/images/priv/5.png",
    tint: "dark",
  },
  t06: {
    id: "06",
    title: "Report an issue",
    desc: "Vulnerabilities, safety concerns, disputes, payments.",
    img: "/images/priv/6.png",
    tint: "dark",
  },
} as const satisfies Record<string, Tile>;

const OVERLAY = {
  dark: "bg-gradient-to-t from-[#0b1a1f]/90 via-[#0b1a1f]/35 to-[#0b1a1f]/10",
  teal: "bg-gradient-to-t from-[#0b6b5d]/95 via-[#0b6b5d]/80 to-[#0b6b5d]/70",
} as const;

const OUTLINE_NUM =
  "font-medium leading-none text-transparent [-webkit-text-stroke:1.5px_#ffffff]";

function PrivacyTile({
  tile,
  numberClass,
  className = "",
}: {
  tile: Tile;
  numberClass: string;
  className?: string;
}) {
  return (
    <a
      href="#"
      className={`group relative block overflow-hidden rounded-[22px] ${className}`}
    >
      <img
        src={tile.img}
        alt={tile.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className={`absolute inset-0 ${OVERLAY[tile.tint]}`} />

      <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
        <span className={`${OUTLINE_NUM} ${numberClass}`}>{tile.id}</span>
        <div>
          <h3 className="text-[15px] font-semibold leading-tight tracking-[-0.01em] text-white sm:text-[17px]">
            {tile.title}
          </h3>
          <p className="mt-1 text-[10.5px] leading-snug text-white/80 sm:text-[11px]">
            {tile.desc}
          </p>
        </div>
      </div>
    </a>
  );
}

export default function PrivacyCenterHero() {
  return (
    <main className="min-h-screen bg-[#F7F5F0] p-2 text-[#14232b] antialiased sm:p-3">
      <section className="mx-auto flex max-w-[1380px] flex-col gap-2 lg:min-h-[calc(100vh-24px)] lg:flex-row lg:gap-2.5">
        {/* Left card */}
        <div className="flex flex-col justify-center rounded-[28px] bg-white px-6 py-10 sm:px-10 lg:w-[41.5%] lg:shrink-0 lg:px-11">
          <p className="mb-6 flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0b6b5d]">
            <span className="h-px w-6 bg-[#0b6b5d]" />
            Security &amp; Privacy · Privacy Center
          </p>

          <h1 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#14232b] sm:text-[44px] lg:text-[46px]">
            Understand your privacy choices —{" "}
            <span className="text-[#0b6b5d]">
              and use the right path for your data.
            </span>
          </h1>

          <p className="mt-6 max-w-[440px] text-[12.5px] leading-[1.7] text-[#4b5963]">
            Privacy can mean reading the current notice, changing a preference,
            managing account or profile data, making a privacy request, or
            reporting an issue. Start with what you want to do; ZoikoRum routes
            you to the authoritative process for that context.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0b6b5d] px-5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#095649]"
            >
              Find My Privacy Action
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#"
              className="inline-flex h-10 items-center rounded-lg border border-[#d6dbd9] bg-white px-5 text-[12.5px] font-semibold text-[#14232b] transition-colors hover:bg-[#f4f6f5]"
            >
              Read Privacy Policy
            </a>
          </div>
        </div>

        {/* Right bento */}
        <div className="relative flex flex-1 flex-col gap-2 lg:gap-2.5">
          {/* Row 1 */}
          <div className="flex flex-col gap-2 sm:flex-row lg:min-h-0 lg:flex-[0.62] lg:gap-2.5">
            <PrivacyTile
              tile={TILES.t01}
              numberClass="text-[44px] sm:text-[52px]"
              className="min-h-[220px] sm:flex-[2]"
            />
            <div className="flex min-h-[220px] flex-col gap-2 sm:flex-1 lg:gap-2.5">
              <PrivacyTile
                tile={TILES.t02}
                numberClass="text-[30px] sm:text-[34px]"
                className="min-h-[130px] flex-1"
              />
              <PrivacyTile
                tile={TILES.t03}
                numberClass="text-[30px] sm:text-[34px]"
                className="min-h-[130px] flex-1"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:min-h-0 lg:flex-1 lg:gap-2.5">
            <PrivacyTile
              tile={TILES.t04}
              numberClass="text-[44px] sm:text-[52px]"
              className="min-h-[260px]"
            />
            <PrivacyTile
              tile={TILES.t05}
              numberClass="text-[44px] sm:text-[52px]"
              className="min-h-[260px]"
            />
            <PrivacyTile
              tile={TILES.t06}
              numberClass="text-[44px] sm:text-[52px]"
              className="min-h-[260px]"
            />
          </div>

          {/* Small dark handle between tiles 05 and 06 */}
          <span className="pointer-events-none absolute bottom-[28%] right-[32.5%] hidden h-3 w-1.5 rounded-sm bg-[#14232b] sm:block" />
        </div>
      </section>
    </main>
  );
}
