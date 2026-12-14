/**
 * Style samples drawn in code, inspired by looks in the Refero Styles library.
 * Each reacts to its parent card's hover through the `group` class.
 */
import { Chrome } from "./Previews";
import { Phone, PhonePair, type Screen } from "./Screens";
import { Photo } from "./Photo";

export type StyleSample = {
  id: string;
  name: string;
  goodFor: string;
  palette: [string, string, string];
  description: string;
  tech: string[];
};

export const styleSamples: StyleSample[] = [
  { id: "devtool", name: "Dark devtool landing", goodFor: "Tech startups and SaaS", palette: ["#0b0d10", "#ffffff", "#7cf2c5"],
    description: "A dark, sharp landing page that makes a tech product feel fast and serious, with pricing and docs pages to match.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { id: "calm", name: "Calm booking app", goodFor: "Clinics, salons and gyms", palette: ["#f6f5fb", "#7c6cf2", "#1d1b2e"],
    description: "Soft colors and a clear booking flow, so customers pick a service and a time in a few taps, on the web or in a phone app.",
    tech: ["Next.js", "React Native", "Node.js", "Express", "MongoDB"] },
  { id: "loud", name: "Loud maximalist color", goodFor: "Restaurants and food brands", palette: ["#ffde3a", "#ff4fa3", "#2f5bff"],
    description: "Big type and loud color for a brand that wants to be noticed, with a menu and ordering that work best on a phone.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Node.js", "MongoDB"] },
  { id: "glass", name: "Frosted glass UI", goodFor: "Real estate and hotels", palette: ["#0e3b43", "#ffb48a", "#ffffff"],
    description: "Frosted panels over rich color, made for showing places: listings, photos and a request for a viewing.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"] },
  { id: "lookbook", name: "Fashion lookbook", goodFor: "Clothing and shoe stores", palette: ["#f1eee9", "#1c1c1c", "#b9a48f"],
    description: "A quiet layout with big photos and serif type, so the products do the selling.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"] },
  { id: "apothecary", name: "Earthy apothecary", goodFor: "Cafés, bakeries and cosmetics", palette: ["#ebe4d3", "#4b5a2a", "#b5643c"],
    description: "Warm, earthy and handmade in feel, for small brands with a story to tell.",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "MySQL"] },
];

const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";

function Devtool() {
  return (
    <Chrome bg="#0b0d10" bar="#14171c" dark>
      <div className="relative flex h-full flex-col overflow-hidden px-4 pt-3 text-white">
        <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="absolute -bottom-10 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full bg-[#7cf2c5] opacity-25 blur-2xl transition-opacity duration-700 group-hover:opacity-50" />
        <div className="relative flex items-center justify-between text-[7px]">
          <span className="flex items-center gap-1 text-[9px] font-semibold">
            <span className="size-2 rounded-[2px] bg-white" /> Stackline
          </span>
          <span className="flex gap-2.5 text-white/60">
            <span>Product</span>
            <span>Docs</span>
            <span>Pricing</span>
            <span>Blog</span>
          </span>
          <span className="rounded-full bg-white/10 px-1.5 py-0.5">Sign in</span>
        </div>
        <div className="relative mt-3 flex flex-col items-center text-center">
          <span className="rounded-full border border-white/15 px-1.5 py-[1px] text-[7px] text-white/70">Stackline 2.0 is out</span>
          <p className="mt-1.5 text-[16px] leading-[1.02] font-semibold tracking-[-0.04em]">
            Ship your product
            <br />
            the same day
          </p>
          <p className="mt-1 max-w-[70%] text-[7px] leading-snug text-white/55">Push your code and get a live link in seconds. No servers to set up.</p>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded-full bg-white px-2 py-0.5 text-[7px] font-semibold text-black">Start free</span>
            <span className="rounded-full border border-white/25 px-2 py-0.5 text-[7px]">Read the docs</span>
          </div>
        </div>
        <div className="relative mt-auto rounded-t-md border border-b-0 border-white/10 bg-[#0f1216] px-2 pt-1.5 pb-2 font-mono text-[6.8px] leading-[1.75]">
          <p className="text-white/45">~/my-app</p>
          <p>
            <span className="text-[#7cf2c5]">$</span> stackline deploy
          </p>
          <p className="text-white/60">Building my-app, 42 files</p>
          <p className="opacity-40 transition-opacity duration-500 group-hover:opacity-100">
            <span className="text-[#7cf2c5]">Live</span> at my-app.stackline.dev in 1.2s
          </p>
        </div>
      </div>
    </Chrome>
  );
}

const slots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];

function Calm() {
  return (
    <Chrome bg="#f6f5fb" bar="#ecebf4">
      <div className="flex h-full flex-col p-3 text-[#1d1b2e]">
        <div className="flex items-center justify-between text-[7px]">
          <span className="flex items-center gap-1 text-[9px] font-semibold">
            <span className="size-2 rounded-full bg-[#7c6cf2]" /> Calma
          </span>
          <span className="flex gap-2.5 opacity-60">
            <span>Services</span>
            <span>Team</span>
            <span>Prices</span>
          </span>
          <span className="rounded-full bg-[#1d1b2e] px-2 py-0.5 font-semibold text-white">Sign in</span>
        </div>
        <div className="mt-2.5 flex min-h-0 flex-1 gap-3">
          <div className="flex flex-1 flex-col">
            <p className="text-[15px] leading-[1.08] font-semibold tracking-[-0.03em]">
              Book a visit
              <br />
              in seconds
            </p>
            <p className="mt-1.5 text-[7.5px] leading-snug opacity-65">
              Haircuts, massages and nails in Sheikh Zayed. Pick a time that suits you and pay at the salon.
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="flex -space-x-1.5">
                {(["woman", "woman2", "man"] as const).map((n) => (
                  <span key={n} className="block size-4 overflow-hidden rounded-full ring-2 ring-[#f6f5fb]">
                    <Photo name={n} w={64} />
                  </span>
                ))}
              </span>
              <span className="text-[6.5px] opacity-65">2,400 visits booked</span>
            </div>
            <span className="mt-auto self-start rounded-full bg-[#7c6cf2] px-2.5 py-1 text-[8px] font-semibold text-white">Book now</span>
          </div>
          <div className="flex w-[50%] flex-col overflow-hidden rounded-xl bg-white shadow-[0_8px_20px_-8px_rgb(60_40_160/0.3)]">
            <div className="h-[44%] shrink-0 overflow-hidden">
              <Photo name="salon" w={360} className={`transition-transform duration-700 ${ease} group-hover:scale-105`} />
            </div>
            <div className="p-1.5">
              <p className="text-[8px] font-semibold">Haircut and blow-dry</p>
              <p className="text-[6.5px] opacity-60">45 min, with Nour</p>
              <div className="mt-1 grid grid-cols-3 gap-1">
                {slots.map((t, i) => (
                  <span
                    key={t}
                    className={`rounded-full py-[2px] text-center text-[6.5px] font-medium transition-colors duration-500 ${
                      i === 2
                        ? "bg-[#7c6cf2] text-white group-hover:bg-[#f1effd] group-hover:text-[#1d1b2e]"
                        : i === 4
                          ? "bg-[#f1effd] group-hover:bg-[#7c6cf2] group-hover:text-white"
                          : "bg-[#f1effd]"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

function Loud() {
  return (
    <Chrome bg="#ffde3a" bar="#f2d12c">
      <div className="relative flex h-full flex-col overflow-hidden p-3.5 text-black">
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[10px] font-black tracking-[-0.04em]">SMASH</span>
          <span className="flex items-center gap-2 text-[7px] font-bold">
            <span>Menu</span>
            <span>Branches</span>
            <span className="rounded-full border-[1.5px] border-black px-1.5">Order</span>
          </span>
        </div>
        <p className="relative z-10 mt-2 text-[29px] leading-[0.82] font-black tracking-[-0.06em]">
          SMASH
          <br />
          BURGERS
        </p>
        <p className="relative z-10 mt-1.5 max-w-[46%] text-[7px] leading-snug font-bold">
          Two thin patties, crispy edges, melted cheese. Made to order in Zamalek.
        </p>
        <span className="relative z-10 mt-auto self-start rounded-md bg-[#2f5bff] px-2 py-1 text-[8px] font-bold text-white">Order now</span>
        <div
          className={`absolute -right-4 -bottom-6 size-[158px] overflow-hidden rounded-full border-[3px] border-black transition-transform duration-700 ${ease} group-hover:scale-105 group-hover:-rotate-6`}
        >
          <Photo name="burger" w={400} />
        </div>
        <span
          className={`absolute top-9 right-[120px] z-10 grid size-11 place-items-center rounded-full bg-[#ff4fa3] text-[8px] font-black text-white transition-transform duration-500 ${ease} -rotate-12 group-hover:scale-110 group-hover:rotate-12`}
        >
          NEW!
        </span>
      </div>
    </Chrome>
  );
}

function Glass() {
  return (
    <Chrome bg="#0e3b43" bar="#0b3037" dark>
      <div className="relative h-full overflow-hidden text-white">
        <Photo name="villa" w={640} className={`absolute inset-0 transition-transform duration-[1200ms] ${ease} group-hover:scale-105`} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(8_30_36/0.6),transparent_45%,rgb(8_30_36/0.55))]" />
        <div className="relative flex h-full flex-col p-3">
          <div className="flex items-center justify-between text-[7px]">
            <span className="text-[9px] font-semibold">Haven Homes</span>
            <span className="flex gap-2.5 text-white/85">
              <span>Buy</span>
              <span>Rent</span>
              <span>Sell</span>
            </span>
          </div>
          <p className="mt-2 text-[15px] leading-[1.05] font-semibold tracking-[-0.03em]">
            Find a home
            <br />
            by the sea
          </p>
          <div className="mt-auto flex items-end justify-between gap-2">
            <div className="w-[60%] rounded-xl border border-white/30 bg-white/15 p-2 backdrop-blur-md">
              <p className="text-[10px] font-semibold">Villa with a private pool</p>
              <p className="text-[7px] text-white/85">North Coast, 4 bedrooms, 3 baths</p>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="text-[10px] font-semibold">EGP 18.5M</span>
                <span className="flex gap-1">
                  <span className="rounded-full bg-white/25 px-1.5 text-[6.5px]">Pool</span>
                  <span className="rounded-full bg-white/25 px-1.5 text-[6.5px]">Sea view</span>
                </span>
              </div>
            </div>
            <span className="rounded-full bg-white px-2 py-1 text-[7.5px] font-semibold text-[#0e3b43]">Book a viewing</span>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

function Lookbook() {
  return (
    <Chrome bg="#f1eee9" bar="#e7e3dc">
      <div className="flex h-full flex-col p-3 text-[#1c1c1c]">
        <div className="grid grid-cols-3 items-center text-[7px]">
          <span className="flex gap-2 opacity-70">
            <span>Women</span>
            <span>Men</span>
            <span>Journal</span>
          </span>
          <span className="text-center font-serif text-[11px] tracking-[0.2em]">MAISON</span>
          <span className="flex justify-end gap-2 opacity-70">
            <span>Search</span>
            <span>Bag (0)</span>
          </span>
        </div>
        <div className="mt-2 grid min-h-0 flex-1 grid-cols-[1fr_1.15fr_0.9fr] gap-1.5">
          <div className="flex flex-col justify-between pr-1">
            <p className="font-serif text-[21px] leading-[0.95]">
              New
              <br />
              season
            </p>
            <div>
              <p className="text-[7px] leading-snug opacity-70">Wool, linen and cotton, cut and sewn in Cairo.</p>
              <span className="mt-1 inline-block border-b border-[#1c1c1c] text-[7px]">Shop women</span>
            </div>
          </div>
          <div className="overflow-hidden">
            <Photo name="coat" w={360} className={`transition-transform duration-700 ${ease} group-hover:scale-105`} />
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="min-h-0 flex-1 overflow-hidden">
              <Photo name="fashion" w={240} className={`transition-transform duration-700 ${ease} group-hover:scale-110`} />
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <Photo name="fashion2" w={240} className={`transition-transform duration-700 ${ease} group-hover:scale-110`} />
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

function Apothecary() {
  return (
    <Chrome bg="#ebe4d3" bar="#e0d8c4">
      <div className="flex h-full gap-3 p-3 text-[#4b5a2a]">
        <div className="flex flex-1 flex-col">
          <div className="flex items-center gap-3 text-[7px]">
            <span className="font-serif text-[11px] font-semibold">Olive &amp; Clay</span>
            <span className="opacity-70">Shop</span>
            <span className="opacity-70">Story</span>
            <span className="opacity-70">Visit</span>
          </div>
          <p className="mt-4 font-serif text-[19px] leading-[1.02] font-semibold">
            Made slowly,
            <br />
            by hand
          </p>
          <p className="mt-1.5 text-[7.5px] leading-snug opacity-75">Olive oil soaps, body oils and candles, poured in small batches in Fayoum.</p>
          <div className="mt-auto flex items-center gap-2">
            <span className="rounded-full bg-[#b5643c] px-2.5 py-1 text-[8px] font-semibold text-[#f6f0e2]">Shop the range</span>
            <span className="text-[7px] underline underline-offset-2">Our story</span>
          </div>
        </div>
        <div className="relative w-[46%] overflow-hidden rounded-t-[70px] rounded-b-md">
          <Photo name="soap" w={360} className={`transition-transform duration-700 ${ease} group-hover:scale-105`} />
          <span className="absolute bottom-2 left-2 rounded-full bg-[#f6f0e2]/90 px-1.5 py-0.5 text-[6.5px] font-semibold">Olive soap, EGP 120</span>
        </div>
      </div>
    </Chrome>
  );
}

function DevtoolPricing() {
  const plans = [
    { name: "Hobby", price: "$0", hi: false, cta: "Start free" },
    { name: "Pro", price: "$20", hi: true, cta: "Choose Pro" },
    { name: "Team", price: "$60", hi: false, cta: "Talk to us" },
  ];
  return (
    <Chrome bg="#0b0d10" bar="#14171c" dark>
      <div className="relative flex h-full flex-col items-center overflow-hidden px-4 pt-4 text-white">
        <div className="absolute -top-16 left-1/2 h-32 w-2/3 -translate-x-1/2 rounded-full bg-[#7cf2c5] opacity-15 blur-3xl" />
        <p className="relative text-[14px] font-semibold tracking-[-0.04em]">Simple pricing</p>
        <p className="relative mt-0.5 text-[7px] text-white/55">Start free. Upgrade when you grow.</p>
        <div className="relative mt-3 grid w-full flex-1 grid-cols-3 gap-2 pb-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-lg border p-2 transition-transform duration-500 ${ease} ${
                p.hi ? "border-[#7cf2c5]/60 bg-[#7cf2c5]/[0.06] group-hover:-translate-y-1.5" : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-semibold">{p.name}</span>
                {p.hi && <span className="rounded-full bg-[#7cf2c5] px-1 text-[6px] font-semibold text-black">Popular</span>}
              </div>
              <p className="mt-1.5 text-[17px] font-semibold tracking-[-0.04em]">
                {p.price}
                <span className="text-[7px] font-normal text-white/50"> /month</span>
              </p>
              {[70, 84, 60].map((w) => (
                <span key={w} className="mt-1.5 flex items-center gap-1">
                  <span className="size-1.5 shrink-0 rounded-full bg-[#7cf2c5]/80" />
                  <span className="h-1 rounded-full bg-white/20" style={{ width: `${w}%` }} />
                </span>
              ))}
              <span
                className={`mt-auto rounded-full py-0.5 text-center text-[7px] font-semibold ${
                  p.hi ? "bg-white text-black" : "border border-white/20"
                }`}
              >
                {p.cta}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function DevtoolDocs() {
  return (
    <Chrome bg="#0b0d10" bar="#14171c" dark>
      <div className="flex h-full text-white">
        <div className="w-[26%] border-r border-white/10 p-2.5">
          <span className="flex items-center gap-1 text-[8px] font-semibold">
            <span className="size-2 rounded-[2px] bg-white" /> Docs
          </span>
          {["Getting started", "Install", "Deploy", "API", "Guides"].map((s, i) => (
            <p key={s} className={`mt-1.5 rounded px-1 py-[1px] text-[7px] ${i === 1 ? "bg-white/10 text-white" : "text-white/50"}`}>
              {s}
            </p>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col p-3">
          <p className="text-[13px] font-semibold tracking-[-0.03em]">Install</p>
          <span className="mt-1.5 block h-1 w-11/12 rounded-full bg-white/15" />
          <span className="mt-1 block h-1 w-3/4 rounded-full bg-white/15" />
          <div className="mt-2.5 rounded-md border border-white/10 bg-white/[0.04] p-2 font-mono text-[7.5px] leading-[1.8]">
            <div className="flex justify-between">
              <span>
                <span className="text-[#7cf2c5]">$</span> npm i stackline
              </span>
              <span className="rounded bg-white/10 px-1 text-[6px] transition-colors duration-300 group-hover:bg-[#7cf2c5] group-hover:text-black">
                Copy
              </span>
            </div>
            <p>
              <span className="text-[#9fb6ff]">import</span> {"{ ship }"} <span className="text-[#9fb6ff]">from</span>{" "}
              <span className="text-[#ffb86b]">&quot;stackline&quot;</span>
            </p>
            <p className="text-white/40">{"// one line to go live"}</p>
            <p>
              ship(<span className="text-[#ffb86b]">&quot;my-app&quot;</span>)
            </p>
          </div>
          <div className="mt-auto flex justify-between text-[7px] text-white/50">
            <span>Previous: Getting started</span>
            <span className="text-white">Next: Deploy</span>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

function CalmSchedule() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  return (
    <Chrome bg="#f6f5fb" bar="#ecebf4">
      <div className="flex h-full flex-col p-3 text-[#1d1b2e]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-[9px] font-semibold">
            <span className="size-2 rounded-full bg-[#7c6cf2]" /> Calma
          </span>
          <div className="flex items-center gap-1.5 text-[7px]">
            {["Service", "Time", "Details"].map((s, i) => (
              <span key={s} className={`flex items-center gap-1 ${i === 1 ? "font-semibold" : "opacity-50"}`}>
                <span
                  className={`grid size-3 place-items-center rounded-full text-[6px] ${
                    i <= 1 ? "bg-[#7c6cf2] text-white" : "bg-[#1d1b2e]/10"
                  }`}
                >
                  {i + 1}
                </span>
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-2.5 flex min-h-0 flex-1 gap-2.5">
          <div className="flex-1 rounded-xl bg-white p-2 shadow-[0_6px_16px_-8px_rgb(60_40_160/0.25)]">
            <p className="text-[8px] font-semibold">March</p>
            <div className="mt-1 grid grid-cols-7 gap-[3px]">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <span key={i} className="text-center text-[6px] opacity-40">
                  {d}
                </span>
              ))}
              {days.map((d) => (
                <span
                  key={d}
                  className={`grid h-[22px] place-items-center rounded-full text-[6.5px] transition-colors duration-300 ${
                    d === 12
                      ? "bg-[#7c6cf2] text-white group-hover:bg-[#f1effd] group-hover:text-[#1d1b2e]"
                      : d === 19
                        ? "group-hover:bg-[#7c6cf2] group-hover:text-white"
                        : ""
                  } ${[3, 4, 10, 24].includes(d) ? "opacity-30" : ""}`}
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
          <div className="flex w-[34%] flex-col gap-1">
            <p className="text-[8px] font-semibold">Available times</p>
            {["09:00", "10:30", "12:00", "14:30", "16:00"].map((t, i) => (
              <span
                key={t}
                className={`rounded-lg border py-1 text-center text-[7px] ${
                  i === 1 ? "border-[#7c6cf2] bg-[#7c6cf2] text-white" : "border-[#1d1b2e]/10 bg-white"
                }`}
              >
                {t}
              </span>
            ))}
            <span className="mt-auto rounded-full bg-[#1d1b2e] py-1 text-center text-[7px] font-semibold text-white">Continue</span>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

function CalmMobile() {
  const visits = [
    { n: "Haircut", t: "Thu, 10:30", hi: true },
    { n: "Massage", t: "Sat, 16:00", hi: false },
    { n: "Nails", t: "Mon, 12:00", hi: false },
  ];
  return (
    <PhonePair>
      <Phone bg="#f6f5fb">
        <div className="flex flex-1 flex-col px-2.5 text-[#1d1b2e]">
          <p className="text-[7px] opacity-60">Good morning</p>
          <p className="text-[11px] font-semibold tracking-[-0.03em]">Your visits</p>
          {visits.map((v) => (
            <div key={v.n} className={`mt-1.5 rounded-lg p-1.5 ${v.hi ? "bg-[#7c6cf2] text-white" : "bg-white"}`}>
              <p className="text-[8px] font-semibold">{v.n}</p>
              <p className="text-[6.5px] opacity-70">{v.t}</p>
            </div>
          ))}
          <span className="mt-auto mb-3 rounded-full bg-[#1d1b2e] py-1 text-center text-[7px] font-semibold text-white">
            Book a new visit
          </span>
        </div>
      </Phone>
      <Phone bg="#ffffff">
        <div className="flex flex-1 flex-col items-center px-2.5 pt-8 text-center text-[#1d1b2e]">
          <span className={`grid size-12 place-items-center rounded-full bg-[#f1effd] transition-transform duration-500 ${ease} group-hover:scale-110`}>
            <span className="grid size-7 place-items-center rounded-full bg-[#7c6cf2]">
              <span className="mb-0.5 h-1.5 w-3 -rotate-45 border-b-2 border-l-2 border-white" />
            </span>
          </span>
          <p className="mt-3 text-[11px] font-semibold">You&rsquo;re booked</p>
          <p className="mt-0.5 text-[7px] opacity-60">Haircut, Thu 12 March, 10:30</p>
          <div className="mt-3 w-full rounded-lg bg-[#f6f5fb] p-1.5 text-left">
            <span className="block h-1 w-3/4 rounded-full bg-[#1d1b2e]/15" />
            <span className="mt-1 block h-1 w-1/2 rounded-full bg-[#1d1b2e]/10" />
          </div>
          <span className="mt-auto mb-3 w-full rounded-full border border-[#1d1b2e]/15 py-1 text-[7px]">Add to calendar</span>
        </div>
      </Phone>
    </PhonePair>
  );
}

function Burger({ w = 64 }: { w?: number }) {
  return (
    <span
      className={`block overflow-hidden rounded-full border-2 border-black transition-transform duration-500 ${ease} group-hover:scale-105 group-hover:-rotate-6`}
      style={{ width: w, height: w }}
    >
      <Photo name="burger" w={w * 3} />
    </span>
  );
}

function LoudMenu() {
  const items = [
    { n: "Classic", p: "185", ph: "burger" },
    { n: "Double", p: "240", ph: "burger2" },
    { n: "Chicken", p: "170", ph: "burger3" },
    { n: "Fries", p: "60", ph: "fries" },
    { n: "Side salad", p: "70", ph: "salad" },
    { n: "Shake", p: "90", ph: "shake" },
  ] as const;
  return (
    <Chrome bg="#ffde3a" bar="#f2d12c">
      <div className="flex h-full flex-col p-3 text-black">
        <div className="flex items-end justify-between">
          <p className="text-[26px] leading-none font-black tracking-[-0.06em]">MENU</p>
          <div className="flex gap-1">
            {["Burgers", "Sides", "Drinks"].map((t, i) => (
              <span key={t} className={`rounded-full border-[1.5px] border-black px-1.5 text-[7px] font-bold ${i === 0 ? "bg-black text-[#ffde3a]" : ""}`}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-2 grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-1.5">
          {items.map((it) => (
            <div key={it.n} className="flex min-h-0 flex-col overflow-hidden rounded-lg border-[1.5px] border-black bg-white">
              <div className="min-h-0 flex-1 overflow-hidden">
                <Photo name={it.ph} w={200} className={`transition-transform duration-500 ${ease} group-hover:scale-110`} />
              </div>
              <div className="flex items-center justify-between px-1 py-[3px]">
                <p className="text-[7.5px] font-black">{it.n}</p>
                <span className="rounded-full bg-[#ff4fa3] px-1 text-[6px] font-bold text-white">{it.p}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function LoudMobile() {
  const cart = [
    { n: "Classic Smash", p: "185", ph: "burger" },
    { n: "Fries", p: "60", ph: "fries" },
    { n: "Shake", p: "90", ph: "shake" },
  ] as const;
  return (
    <PhonePair>
      <Phone bg="#ffde3a">
        <div className="flex flex-1 flex-col items-center px-2.5 text-black">
          <p className="self-start text-[9px] font-black tracking-[-0.04em]">SMASH</p>
          <div className="mt-4">
            <Burger w={84} />
          </div>
          <p className="mt-3 text-[13px] leading-none font-black tracking-[-0.05em]">CLASSIC SMASH</p>
          <p className="mt-1 text-center text-[7px] font-bold">Two patties, cheese, pickles, smash sauce</p>
          <span className="mt-auto mb-3 w-full rounded-md bg-[#2f5bff] py-1 text-center text-[8px] font-bold text-white">Add to order, 185</span>
        </div>
      </Phone>
      <Phone bg="#ffffff">
        <div className="flex flex-1 flex-col px-2.5 text-black">
          <p className="text-[12px] font-black tracking-[-0.04em]">YOUR ORDER</p>
          {cart.map((c) => (
            <div key={c.n} className="mt-1.5 flex items-center gap-1.5 rounded-md border-[1.5px] border-black p-1 text-[7.5px] font-bold">
              <span className="block size-6 shrink-0 overflow-hidden rounded-[4px]">
                <Photo name={c.ph} w={80} />
              </span>
              <span className="flex-1">{c.n}</span>
              <span>{c.p}</span>
            </div>
          ))}
          <div className="mt-2 flex justify-between text-[9px] font-black">
            <span>Total</span>
            <span>335</span>
          </div>
          <span className="mt-auto mb-3 rounded-md bg-[#ff4fa3] py-1 text-center text-[8px] font-bold text-white">Checkout</span>
        </div>
      </Phone>
    </PhonePair>
  );
}

const homes = [
  { t: "Villa with a pool", d: "North Coast, 4 bed", p: "EGP 18.5M", ph: "villa2" },
  { t: "Bright apartment", d: "Zamalek, 3 bed", p: "EGP 9.2M", ph: "apartment" },
  { t: "City loft", d: "New Cairo, 2 bed", p: "EGP 6.8M", ph: "loft" },
] as const;

function GlassListings() {
  return (
    <Chrome bg="#0e3b43" bar="#0b3037" dark>
      <div className="relative h-full overflow-hidden p-3 text-white">
        <span className="absolute -top-8 right-0 size-32 rounded-full bg-[#ffb48a] opacity-40 blur-3xl" />
        <span className="absolute -bottom-10 -left-6 size-32 rounded-full bg-[#1f9aa8] opacity-70 blur-2xl" />
        <div className="relative flex h-full flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-semibold">Haven Homes</span>
            <span className="text-[7px] text-white/75">36 homes for sale</span>
          </div>
          <div className="mt-2 flex gap-1.5 rounded-full border border-white/25 bg-white/10 p-1 backdrop-blur-md">
            {["Anywhere in Egypt", "Any price", "2+ bedrooms"].map((f) => (
              <span key={f} className="flex-1 truncate rounded-full bg-white/10 px-2 py-0.5 text-[7px]">
                {f}
              </span>
            ))}
            <span className="rounded-full bg-white px-2 py-0.5 text-[7px] font-semibold text-[#0e3b43]">Search</span>
          </div>
          <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-3 gap-2">
            {homes.map((h, i) => (
              <div
                key={h.t}
                className={`flex min-h-0 flex-col overflow-hidden rounded-xl border border-white/25 bg-white/10 backdrop-blur-md transition-transform duration-500 ${ease} group-hover:-translate-y-1.5`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="min-h-0 flex-1 overflow-hidden">
                  <Photo name={h.ph} w={240} />
                </div>
                <div className="p-1.5">
                  <p className="text-[7.5px] font-semibold">{h.t}</p>
                  <p className="text-[6.5px] text-white/75">{h.d}</p>
                  <p className="mt-0.5 text-[8px] font-semibold">{h.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
  );
}

function GlassProperty() {
  return (
    <Chrome bg="#0e3b43" bar="#0b3037" dark>
      <div className="relative flex h-full gap-2.5 overflow-hidden p-3 text-white">
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl">
            <Photo name="apartment2" w={480} className={`transition-transform duration-1000 ${ease} group-hover:scale-105`} />
            <span className="absolute top-2 left-2 rounded-full border border-white/40 bg-white/20 px-1.5 text-[7px] backdrop-blur-md">For sale</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {(["apartment", "loft", "villa2"] as const).map((p) => (
              <span key={p} className="block h-8 overflow-hidden rounded-md">
                <Photo name={p} w={120} />
              </span>
            ))}
          </div>
        </div>
        <div className="flex w-[38%] flex-col rounded-xl border border-white/25 bg-white/10 p-2 backdrop-blur-md">
          <p className="text-[10px] leading-tight font-semibold">Bright apartment in Zamalek</p>
          <p className="mt-0.5 text-[7px] text-white/80">3 bed, 2 bath, 140 m²</p>
          <p className="mt-1 text-[11px] font-semibold">EGP 9.2M</p>
          <p className="mt-1.5 text-[7px] text-white/80">Choose a day to visit</p>
          <div className="mt-1 grid grid-cols-3 gap-1">
            {["Sat", "Sun", "Mon"].map((d, i) => (
              <span key={d} className={`rounded-md py-0.5 text-center text-[7px] ${i === 1 ? "bg-white text-[#0e3b43]" : "bg-white/15"}`}>
                {d}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="block size-5 overflow-hidden rounded-full">
              <Photo name="woman2" w={64} />
            </span>
            <span className="text-[7px] leading-tight">
              <span className="block font-semibold">Mariam Adel</span>
              <span className="text-white/70">Your agent</span>
            </span>
          </div>
          <span className="mt-auto rounded-full bg-white py-1 text-center text-[7.5px] font-semibold text-[#0e3b43]">Book a viewing</span>
        </div>
      </div>
    </Chrome>
  );
}

function LookbookProduct() {
  return (
    <Chrome bg="#f1eee9" bar="#e7e3dc">
      <div className="flex h-full gap-3 p-3 text-[#1c1c1c]">
        <div className="flex w-[54%] gap-1.5">
          <div className="flex-1 overflow-hidden">
            <Photo name="coat2" w={300} className={`transition-transform duration-700 ${ease} group-hover:scale-105`} />
          </div>
          <div className="flex w-[36%] flex-col gap-1.5">
            <div className="min-h-0 flex-1 overflow-hidden">
              <Photo name="coat" w={160} />
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <Photo name="fashion3" w={160} />
            </div>
          </div>
        </div>
        <div className="flex flex-1 flex-col">
          <span className="font-serif text-[8px] tracking-[0.18em]">MAISON</span>
          <p className="mt-2 font-serif text-[16px] leading-tight">Long wool coat</p>
          <p className="mt-0.5 text-[8px] opacity-70">EGP 4,200</p>
          <div className="mt-2 flex gap-1.5">
            {["#2b2a28", "#b9a48f", "#d8cfc4"].map((c, i) => (
              <span key={c} className={`size-3 rounded-full ${i === 1 ? "ring-1 ring-[#1c1c1c] ring-offset-1 ring-offset-[#f1eee9]" : ""}`} style={{ background: c }} />
            ))}
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1">
            {["XS", "S", "M", "L"].map((sz) => (
              <span key={sz} className={`border py-0.5 text-center text-[7px] ${sz === "M" ? "border-[#1c1c1c] bg-[#1c1c1c] text-white" : "border-[#1c1c1c]/25"}`}>
                {sz}
              </span>
            ))}
          </div>
          <span className="mt-2.5 bg-[#1c1c1c] py-1 text-center text-[7.5px] text-white transition-colors duration-300 group-hover:bg-[#8c7a68]">Add to bag</span>
          <p className="mt-2 text-[7px] leading-snug opacity-70">Double-faced wool, dropped shoulders, falls below the knee.</p>
          <p className="mt-auto text-[7px] underline underline-offset-2">Free delivery in Cairo and Giza</p>
        </div>
      </div>
    </Chrome>
  );
}

function LookbookMobile() {
  const grid = [
    { n: "Linen shirt", p: "1,450", ph: "fashion" },
    { n: "Wool coat", p: "4,200", ph: "coat" },
    { n: "Knit dress", p: "2,100", ph: "fashion2" },
    { n: "Trench", p: "3,800", ph: "coat2" },
  ] as const;
  return (
    <PhonePair>
      <Phone bg="#2b2a28">
        <div className="relative -mt-1 flex flex-1 flex-col justify-end overflow-hidden p-2.5 text-white">
          <Photo name="fashion3" w={240} className={`absolute inset-0 transition-transform duration-1000 ${ease} group-hover:scale-110`} />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(0_0_0/0.6))]" />
          <span className="relative font-serif text-[8px] tracking-[0.18em]">MAISON</span>
          <p className="relative mt-1 font-serif text-[20px] leading-[0.95]">
            New
            <br />
            season
          </p>
          <span className="relative mt-2 mb-2 text-[7px] underline underline-offset-2">Shop the look</span>
        </div>
      </Phone>
      <Phone bg="#f1eee9">
        <div className="flex min-h-0 flex-1 flex-col px-2 text-[#1c1c1c]">
          <div className="flex justify-between text-[7px]">
            <span className="font-serif tracking-[0.18em]">MAISON</span>
            <span>Bag (1)</span>
          </div>
          <div className="mt-2 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-1.5 pb-3">
            {grid.map((g) => (
              <div key={g.n} className="flex min-h-0 flex-col">
                <div className="min-h-0 flex-1 overflow-hidden">
                  <Photo name={g.ph} w={120} />
                </div>
                <span className="mt-0.5 text-[6px]">{g.n}</span>
                <span className="text-[6px] opacity-60">EGP {g.p}</span>
              </div>
            ))}
          </div>
        </div>
      </Phone>
    </PhonePair>
  );
}

function ApothecaryShop() {
  const products = [
    { n: "Olive oil soap", p: "120", ph: "soap2" },
    { n: "Rosemary body oil", p: "260", ph: "oil" },
    { n: "Fig and cedar candle", p: "310", ph: "candle" },
    { n: "Lavender oil", p: "240", ph: "oil2" },
  ] as const;
  return (
    <Chrome bg="#ebe4d3" bar="#e0d8c4">
      <div className="flex h-full flex-col p-3 text-[#4b5a2a]">
        <div className="flex items-center justify-between">
          <span className="font-serif text-[11px] font-semibold">Olive &amp; Clay</span>
          <div className="flex gap-1">
            {["All", "Soaps", "Oils", "Candles"].map((c, i) => (
              <span key={c} className={`rounded-full px-1.5 text-[7px] ${i === 0 ? "bg-[#4b5a2a] text-[#f6f0e2]" : "border border-[#4b5a2a]/30"}`}>
                {c}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-2 font-serif text-[13px] font-semibold">The shop</p>
        <div className="mt-1.5 grid min-h-0 flex-1 grid-cols-4 gap-2">
          {products.map((p) => (
            <div key={p.n} className="flex min-h-0 flex-col">
              <div className="min-h-0 flex-1 overflow-hidden rounded-md bg-[#f6f0e2]">
                <Photo name={p.ph} w={180} className={`transition-transform duration-500 ${ease} group-hover:scale-110`} />
              </div>
              <p className="mt-1 text-[7px] leading-tight font-semibold">{p.n}</p>
              <p className="text-[7px] opacity-70">EGP {p.p}</p>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function ApothecaryStory() {
  return (
    <Chrome bg="#ebe4d3" bar="#e0d8c4">
      <div className="flex h-full gap-3 p-3 text-[#4b5a2a]">
        <div className="relative w-[46%] overflow-hidden rounded-lg">
          <Photo name="candle2" w={360} className={`transition-transform duration-1000 ${ease} group-hover:scale-105`} />
        </div>
        <div className="flex flex-1 flex-col">
          <span className="font-serif text-[9px] font-semibold">Olive &amp; Clay</span>
          <p className="mt-3 font-serif text-[16px] leading-[1.05] font-semibold">
            From our garden
            <br />
            to your shelf
          </p>
          <p className="mt-2 text-[7.5px] leading-snug opacity-80">
            We started with one olive tree and a kitchen stove. Every bar of soap is still cut by hand, and every candle is poured in our Fayoum workshop.
          </p>
          <span className="mt-auto self-start rounded-full bg-[#b5643c] px-2.5 py-1 text-[8px] font-semibold text-[#f6f0e2]">Visit the shop</span>
        </div>
      </div>
    </Chrome>
  );
}

export const styleScreens: Record<string, Screen[]> = {
  devtool: [
    { label: "Home", C: Devtool },
    { label: "Pricing", C: DevtoolPricing },
    { label: "Docs", C: DevtoolDocs },
  ],
  calm: [
    { label: "Home", C: Calm },
    { label: "Pick a time", C: CalmSchedule },
    { label: "Phone app", C: CalmMobile },
  ],
  loud: [
    { label: "Home", C: Loud },
    { label: "Menu", C: LoudMenu },
    { label: "Phone order", C: LoudMobile },
  ],
  glass: [
    { label: "Home", C: Glass },
    { label: "Listings", C: GlassListings },
    { label: "Property page", C: GlassProperty },
  ],
  lookbook: [
    { label: "Home", C: Lookbook },
    { label: "Product page", C: LookbookProduct },
    { label: "Phone shop", C: LookbookMobile },
  ],
  apothecary: [
    { label: "Home", C: Apothecary },
    { label: "Shop", C: ApothecaryShop },
    { label: "Our story", C: ApothecaryStory },
  ],
};

const map: Record<string, () => React.ReactElement> = {
  devtool: Devtool,
  calm: Calm,
  loud: Loud,
  glass: Glass,
  lookbook: Lookbook,
  apothecary: Apothecary,
};

export function StylePreview({ id }: { id: string }) {
  const P = map[id];
  return P ? <P /> : null;
}
