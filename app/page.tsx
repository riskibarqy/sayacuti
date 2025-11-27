import React from "react";
import type { CSSProperties, SVGProps } from "react";

type IconComponent = (props: SVGProps<SVGSVGElement>) => React.ReactElement;

type DoodleCard = {
  title: string;
  description: string;
  tag: string;
  accent: string;
  gradient: string;
  rotation: number;
  delay: string;
  position: Partial<Record<"top" | "bottom" | "left" | "right", string>>;
  Icon: IconComponent;
};

type FloatingSymbol = {
  glyph: string;
  delay: string;
  x: string;
  y: string;
  size: string;
};

type ScribbleShape = {
  width: number;
  height: number;
  delay: string;
  rotate: string;
  position: Partial<Record<"top" | "bottom" | "left" | "right", string>>;
};

type ScribbleStyle = CSSProperties & { "--scribble-rotate"?: string };

type PhotoFrame = {
  src: string;
  alt: string;
  rotation: number;
  delay: string;
  size: { width: number; height: number };
  position: Partial<Record<"top" | "bottom" | "left" | "right", string>>;
};

const floatingSymbols: FloatingSymbol[] = [
  { glyph: "✶", delay: "0s", x: "8%", y: "16%", size: "text-4xl" },
  { glyph: "✿", delay: "0.4s", x: "82%", y: "12%", size: "text-3xl" },
  { glyph: "✈︎", delay: "0.8s", x: "15%", y: "72%", size: "text-4xl" },
  { glyph: "☻", delay: "1.2s", x: "78%", y: "68%", size: "text-3xl" },
  { glyph: "♡", delay: "1.6s", x: "48%", y: "10%", size: "text-2xl" },
];

const scribbleShapes: ScribbleShape[] = [
  {
    width: 160,
    height: 60,
    delay: "0s",
    rotate: "-12deg",
    position: { top: "22%", left: "6%" },
  },
  {
    width: 190,
    height: 70,
    delay: "0.5s",
    rotate: "9deg",
    position: { top: "18%", right: "8%" },
  },
  {
    width: 120,
    height: 120,
    delay: "1s",
    rotate: "16deg",
    position: { bottom: "20%", left: "14%" },
  },
  {
    width: 210,
    height: 80,
    delay: "1.4s",
    rotate: "-6deg",
    position: { bottom: "18%", right: "12%" },
  },
];

const doodles: DoodleCard[] = [
  {
    title: "Mode Recharge",
    description: "Headphones on, notifikasi off. Lagi isi ulang baterai dulu 😌",
    tag: "SUN DAYS",
    accent: "text-amber-500",
    gradient: "from-yellow-50 via-orange-50 to-rose-100",
    rotation: -6,
    delay: "0s",
    position: { top: "0%", left: "25%" },
    Icon: SunDoodle,
  },
  {
    title: "Ngopi Panjang",
    description: "Ngopi pelan-pelan, kerjaan di-pause dulu sebentar ☕",
    tag: "COFFEE",
    accent: "text-orange-500",
    gradient: "from-rose-50 via-white to-sky-50",
    rotation: 5,
    delay: "0.3s",
    position: { top: "3%", right: "25%" },
    Icon: CoffeeDoodle,
  },
  {
    title: "Vitamin Sea",
    description: "Main ke air dulu biar kepala nggak cuma isi deadline 🌊",
    tag: "CHILL",
    accent: "text-emerald-500",
    gradient: "from-green-50 via-teal-50 to-cyan-50",
    rotation: -3,
    delay: "0.6s",
    position: { top: "59%", left: "0%" },
    Icon: PalmDoodle,
  },
  {
    title: "Tangkap Momen",
    description: "Foto-foto hal receh yang bikin senyum, kerjaan nyusul belakangan 📸",
    tag: "PLAY",
    accent: "text-sky-500",
    gradient: "from-sky-50 via-rose-50 to-white",
    rotation: -2,
    delay: "1.2s",
    position: { bottom: "2%", left: "40%" },
    Icon: CameraDoodle,
  },
];

const photoFrames: PhotoFrame[] = [
  {
    src: "/images/img1.jpeg",
    alt: "Mood board vibes",
    rotation: -9,
    delay: "0s",
    size: { width: 170, height: 200 },
    position: { top: "4%", left: "6%" },
  },
  {
    src: "/images/img2.avif",
    alt: "BYE !",
    rotation: 6,
    delay: "0.3s",
    size: { width: 150, height: 190 },
    position: { top: "8%", right: "8%" },
  },
  {
    src: "/images/img3.jpg",
    alt: "See You On Duty",
    rotation: -4,
    delay: "0.5s",
    size: { width: 160, height: 190 },
    position: { top: "32%", left: "4%" },
  },
  {
    src: "/images/img4.jpeg",
    alt: "HEHEHE",
    rotation: 8,
    delay: "0.7s",
    size: { width: 180, height: 210 },
    position: { top: "40%", right: "4%" },
  },
  {
    src: "/images/img5.jpeg",
    alt: "Analog snaps",
    rotation: -6,
    delay: "0.9s",
    size: { width: 150, height: 190 },
    position: { bottom: "5%", left: "18%" },
  },
  {
    src: "/images/img6.jpg",
    alt: "Daydream desk",
    rotation: 5,
    delay: "1.1s",
    size: { width: 170, height: 250 },
    position: { bottom: "5%", right: "14%" },
  },
];

export default function Home() {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/imgBackground.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-indigo-500 opacity-90 animate-gradient" />
      <div className="absolute inset-0 bg-purple-900/30 mix-blend-multiply" />

      <div className="pointer-events-none absolute inset-0 z-10">
        {floatingSymbols.map((symbol, index) => (
          <span
            key={`symbol-${index}`}
            aria-hidden
            className={`absolute ${symbol.size} text-white/70 animate-float`}
            style={{
              left: symbol.x,
              top: symbol.y,
              animationDelay: symbol.delay,
            }}
          >
            {symbol.glyph}
          </span>
        ))}

        {scribbleShapes.map((shape, index) => {
          const styles: ScribbleStyle = {
            width: shape.width,
            height: shape.height,
            animationDelay: shape.delay,
            "--scribble-rotate": shape.rotate,
            ...shape.position,
          };

          return (
            <span
              key={`scribble-${index}`}
              aria-hidden
              className="absolute block rounded-full border-2 border-dashed border-white/40 bg-white/5 blur-[0.5px] animate-scribble"
              style={styles}
            />
          );
        })}
      </div>

      <div className="relative z-20 flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
        <div className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex">
          <div className="relative flex h-full w-full max-w-6xl items-center justify-center">
            {photoFrames.map((frame) => (
              <div
                key={frame.alt}
                className="absolute"
                style={{
                  ...frame.position,
                  width: frame.size.width,
                  height: frame.size.height,
                  transform: `rotate(${frame.rotation}deg)`,
                }}
              >
                <div
                  className="flex h-full w-full flex-col rounded-[24px] border-[3px] border-white/80 bg-white/80 p-2 text-left text-slate-900 shadow-2xl animate-breeze"
                  style={{ animationDelay: frame.delay }}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <span className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    {frame.alt}
                  </span>
                </div>
              </div>
            ))}

            {doodles.map((doodle) => (
              <div
                key={doodle.title}
                className="absolute"
                style={{
                  ...doodle.position,
                  transform: `rotate(${doodle.rotation}deg)`,
                }}
              >
                <div
                  className={`w-48 rounded-[30px] border-[3px] border-dashed border-slate-900/15 bg-gradient-to-br ${doodle.gradient} p-5 text-left text-slate-800 shadow-2xl backdrop-blur-xl animate-wiggle`}
                  style={{ animationDelay: doodle.delay }}
                >
                  <doodle.Icon className={`h-14 w-14 ${doodle.accent}`} />
                  <span className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-slate-600">
                    {doodle.tag}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">{doodle.title}</h3>
                  <p className="text-sm text-slate-600">{doodle.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-center">
          <div className="relative inline-flex flex-col items-center gap-4 rounded-[40px] border-[3px] border-dashed border-white/60 bg-white/15 px-8 py-10 text-white shadow-2xl backdrop-blur-xl animate-breeze">
            <h1 className="text-6xl font-black uppercase drop-shadow-2xl md:text-8xl">
              SAYA CUTI
            </h1>
            <h2 className="text-4xl font-semibold uppercase text-white/90 drop-shadow-2xl md:text-6xl">
              TERIMAKASIH
            </h2>
            <p className="max-w-2xl text-base text-white/90 md:text-lg">
              Lagi cuti dulu buat isi ulang energi & ide. Chat aja, nanti dibales pas sudah balik. ✨
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:hidden">
            <div className="grid gap-4 sm:grid-cols-2">
              {doodles.map((doodle) => (
                <div
                  key={`mobile-${doodle.title}`}
                  className={`rounded-[28px] border-[3px] border-dashed border-slate-900/10 bg-gradient-to-br ${doodle.gradient} p-5 text-left text-slate-800 shadow-xl animate-breeze`}
                  style={{ animationDelay: doodle.delay }}
                >
                  <doodle.Icon className={`h-12 w-12 ${doodle.accent}`} />
                  <span className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-slate-600">
                    {doodle.tag}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{doodle.title}</h3>
                  <p className="text-sm text-slate-600">{doodle.description}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {photoFrames.map((frame) => (
                <div
                  key={`mobile-photo-${frame.alt}`}
                  className="rounded-[24px] border-[3px] border-white/80 bg-white/80 p-2 text-left text-slate-900 shadow-xl animate-breeze"
                  style={{ animationDelay: frame.delay }}
                >
                  <div className="relative h-36 w-full overflow-hidden rounded-2xl">
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <span className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-slate-500">
                    {frame.alt}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SunDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="32" cy="32" r="11" />
      <path d="M32 10v8" />
      <path d="M32 46v8" />
      <path d="M10 32h8" />
      <path d="M46 32h8" />
      <path d="m17 17 5.5 5.5" />
      <path d="m41.5 41.5 5.5 5.5" />
      <path d="m47 17-5.5 5.5" />
      <path d="m22.5 41.5-5.5 5.5" />
    </svg>
  );
}

function CoffeeDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 24h28v18c0 8-9 12-14 12s-14-4-14-12V24z" />
      <path d="M44 28h6c4 0 8 3 8 8s-4 8-8 8h-6" />
      <path d="M24 14c0 5 4 7 4 12" />
      <path d="M34 14c0 5 4 7 4 12" />
      <path d="M22 24h32" />
    </svg>
  );
}

function PalmDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M32 54V28" />
      <path d="M32 28c-5-6-15-10-22-8 7-4 14-10 22-12 8 2 15 8 22 12-7-2-17 2-22 8z" />
      <path d="M22 38c6-2 14-2 20 0" />
      <path d="M18 44c5-3 11-3 16 0" />
      <path d="M46 42c-5-3-11-3-16 0" />
      <path d="M26 54s-6-2-12 0" />
      <path d="M38 54s6-2 12 0" />
    </svg>
  );
}

function NotebookDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="16" y="12" width="32" height="40" rx="5" />
      <path d="M24 12v40" />
      <path d="M24 20h16" />
      <path d="M24 28h16" />
      <path d="M24 36h12" />
      <path d="M24 44h10" />
    </svg>
  );
}

function CameraDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="10" y="22" width="44" height="28" rx="8" />
      <path d="M22 22l4-6h12l4 6" />
      <circle cx="32" cy="36" r="9" />
      <circle cx="44" cy="28" r="2" fill="currentColor" stroke="none" />
      <path d="M12 50h12" />
    </svg>
  );
}
