/**
 * Drawn mini-screens for each project (illustrations, not screenshots).
 * They react to the parent card's hover through the `group` class.
 */
import { Phone, PhonePair, Scaled, type Screen } from "./Screens";
import { Photo, type PhotoName } from "./Photo";

export function Chrome({
  children,
  bg,
  bar,
  dark = false,
}: {
  children: React.ReactNode;
  bg: string;
  bar: string;
  dark?: boolean;
}) {
  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden rounded-[10px] shadow-[0_18px_40px_-16px_rgb(0_0_0/0.7)]"
      style={{ background: bg }}
    >
      <div className="flex h-6 shrink-0 items-center gap-1.5 px-2.5" style={{ background: bar }}>
        <span className={`size-[7px] rounded-full ${dark ? "bg-white/20" : "bg-black/15"}`} />
        <span className={`size-[7px] rounded-full ${dark ? "bg-white/20" : "bg-black/15"}`} />
        <span className={`size-[7px] rounded-full ${dark ? "bg-white/20" : "bg-black/15"}`} />
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const erpModules = ["Accounting", "Inventory", "Sales", "Purchases", "Reports"];

function ErpShell({ active, children }: { active: number; children: React.ReactNode }) {
  return (
    <Chrome bg="#f4f6f8" bar="#e8ecf0">
      <div className="flex h-full text-[#1a2433]">
        <div className="flex w-[22%] flex-col gap-1.5 bg-[#1a2433] p-2">
          <span className="mb-1 h-2 w-2/3 rounded-full bg-white/80" />
          {erpModules.map((m, i) => (
            <span
              key={m}
              className={`truncate rounded-[3px] px-1 py-[2px] text-[7px] ${i === active ? "bg-white/15 text-white" : "text-white/60"}`}
            >
              {m}
            </span>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-2.5">{children}</div>
      </div>
    </Chrome>
  );
}

function ErpPreview() {
  const bars = [46, 70, 38, 84, 60, 92, 74];
  return (
    <ErpShell active={0}>
      <div className="grid grid-cols-3 gap-1.5">
        {["Revenue", "Stock", "Orders"].map((k, i) => (
          <div key={k} className="rounded-md bg-white p-1.5 shadow-sm">
            <p className="text-[7px] opacity-60">{k}</p>
            <span
              className={`mt-1 block h-1.5 rounded-full transition-all duration-700 ${ease} group-hover:w-full`}
              style={{ width: `${55 + i * 12}%`, background: ["#2f7d5b", "#3c6fd6", "#e08a2c"][i] }}
            />
          </div>
        ))}
      </div>
      <div className="flex flex-1 items-end gap-1 rounded-md bg-white p-2 shadow-sm">
        {bars.map((h, i) => (
          <span
            key={i}
            className={`flex-1 origin-bottom rounded-t-[2px] bg-[#3c6fd6] transition-transform duration-700 ${ease} group-hover:scale-y-110`}
            style={{ height: `${h}%`, opacity: 0.45 + i * 0.08, transitionDelay: `${i * 40}ms` }}
          />
        ))}
      </div>
    </ErpShell>
  );
}

const stockRows = [
  { n: "Steel bolts M8", q: "1,240", s: 0 },
  { n: "Copper wire 2mm", q: "86", s: 1 },
  { n: "Safety gloves", q: "430", s: 0 },
  { n: "Paint, white 5L", q: "0", s: 2 },
  { n: "Pallet wrap", q: "64", s: 1 },
  { n: "Cable ties", q: "2,900", s: 0 },
];
const stockStatus = [
  { t: "In stock", c: "bg-[#e3f3ea] text-[#2f7d5b]" },
  { t: "Low", c: "bg-[#fdf0dc] text-[#b56d12]" },
  { t: "Out", c: "bg-[#fde4e1] text-[#c2412d]" },
];

function ErpInventory() {
  return (
    <ErpShell active={1}>
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold">Inventory</p>
        <span className="rounded-md bg-[#3c6fd6] px-1.5 py-0.5 text-[7px] font-semibold text-white">New item</span>
      </div>
      <div className="flex-1 overflow-hidden rounded-md bg-white shadow-sm">
        <div className="grid grid-cols-[1.7fr_0.8fr_0.8fr] border-b border-[#1a2433]/10 px-2 py-1 text-[6.5px] opacity-60">
          <span>Item</span>
          <span>Qty</span>
          <span>Status</span>
        </div>
        {stockRows.map((r, i) => (
          <div
            key={r.n}
            className="grid grid-cols-[1.7fr_0.8fr_0.8fr] items-center border-b border-[#1a2433]/5 px-2 py-[5px] text-[7px] transition-colors duration-300 group-hover:even:bg-[#f4f6f8]"
            style={{ transitionDelay: `${i * 30}ms` }}
          >
            <span className="truncate font-medium">{r.n}</span>
            <span className="tabular-nums">{r.q}</span>
            <span className={`justify-self-start rounded-full px-1.5 text-[6px] font-semibold ${stockStatus[r.s].c}`}>{stockStatus[r.s].t}</span>
          </div>
        ))}
      </div>
    </ErpShell>
  );
}

function ErpInvoice() {
  const lines = [
    ["Office chairs x 12", "18,000"],
    ["Desks x 6", "21,600"],
    ["Delivery", "750"],
  ];
  return (
    <ErpShell active={0}>
      <div className="flex flex-1 flex-col rounded-md bg-white p-3 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[12px] font-semibold">Invoice</p>
            <p className="text-[7px] opacity-60">INV-0042, due in 14 days</p>
          </div>
          <span className="rounded-full bg-[#e3f3ea] px-1.5 text-[6.5px] font-semibold text-[#2f7d5b]">Paid</span>
        </div>
        <div className="mt-2 text-[7px]">
          <p className="opacity-60">Billed to</p>
          <span className="mt-0.5 block h-1 w-1/3 rounded-full bg-[#1a2433]/20" />
          <span className="mt-1 block h-1 w-1/4 rounded-full bg-[#1a2433]/12" />
        </div>
        <div className="mt-2.5 border-t border-[#1a2433]/10">
          {lines.map(([a, b]) => (
            <div key={a} className="flex justify-between border-b border-[#1a2433]/5 py-1 text-[7px]">
              <span>{a}</span>
              <span className="tabular-nums">{b}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between">
          <div className="flex gap-1">
            <span className="rounded-md bg-[#3c6fd6] px-2 py-0.5 text-[7px] font-semibold text-white">Send</span>
            <span className="rounded-md border border-[#1a2433]/15 px-2 py-0.5 text-[7px]">Print</span>
          </div>
          <p className="text-[11px] font-semibold tabular-nums">EGP 40,350</p>
        </div>
      </div>
    </ErpShell>
  );
}

function OdooPreview() {
  const apps = [
    ["Accounting", "#e46f5a"],
    ["Inventory", "#3aa38f"],
    ["Sales", "#f0a33a"],
    ["Purchase", "#5b7fd6"],
    ["CRM", "#a35bb8"],
    ["Invoicing", "#2f9bd0"],
    ["Employees", "#6bb04a"],
    ["Reports", "#d6577f"],
  ];
  return (
    <Chrome bg="#f6f1f5" bar="#ece4ea">
      <div className="flex h-full flex-col p-3 text-[#3d2a39]">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold">Apps</p>
          <span className="h-3 w-16 rounded-full bg-[#714b67]/15" />
        </div>
        <div className="mt-2 grid flex-1 grid-cols-4 content-center gap-x-1.5 gap-y-2">
          {apps.map(([name, c], i) => (
            <div key={name} className="flex flex-col items-center gap-1">
              <span
                className="block size-7 rounded-[8px] shadow-sm transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:scale-105"
                style={{ background: c, transitionDelay: `${i * 35}ms` }}
              />
              <span className="text-[7px]">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function OdooShell({ app, menu, children }: { app: string; menu: string[]; children: React.ReactNode }) {
  return (
    <Chrome bg="#f9f7f9" bar="#ece4ea">
      <div className="flex h-full flex-col text-[#3d2a39]">
        <div className="flex items-center gap-2.5 bg-[#714b67] px-2.5 py-1.5 text-white">
          <span className="grid size-2.5 grid-cols-2 gap-[1.5px]">
            <span className="rounded-[1px] bg-white/90" />
            <span className="rounded-[1px] bg-white/90" />
            <span className="rounded-[1px] bg-white/90" />
            <span className="rounded-[1px] bg-white/90" />
          </span>
          <span className="text-[8px] font-semibold">{app}</span>
          {menu.map((m) => (
            <span key={m} className="text-[7px] opacity-75">
              {m}
            </span>
          ))}
        </div>
        <div className="flex min-h-0 flex-1 flex-col p-2.5">{children}</div>
      </div>
    </Chrome>
  );
}

const pipeline = [
  { t: "New", cards: [["Nile Foods", "#f0a33a"], ["Cairo Print", "#5b7fd6"], ["Delta Labs", "#3aa38f"]] },
  { t: "Qualified", cards: [["Giza Motors", "#e46f5a"], ["Sun Clinic", "#a35bb8"]] },
  { t: "Proposal", cards: [["Red Sea Hotel", "#2f9bd0"], ["Blue Pharma", "#f0a33a"]] },
  { t: "Won", cards: [["Atlas Steel", "#6bb04a"]] },
];

function OdooPipeline() {
  return (
    <OdooShell app="Sales" menu={["Orders", "Products", "Reports"]}>
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold">Pipeline</p>
        <span className="rounded-[3px] bg-[#714b67] px-1.5 py-0.5 text-[7px] font-semibold text-white">New</span>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-4 gap-1.5">
        {pipeline.map((col, c) => (
          <div key={col.t} className="flex flex-col gap-1 rounded-md bg-[#714b67]/[0.06] p-1">
            <p className="flex justify-between text-[7px] font-semibold">
              {col.t}
              <span className="opacity-50">{col.cards.length}</span>
            </p>
            {col.cards.map(([n, tag], i) => (
              <div
                key={n}
                className={`rounded-[4px] bg-white p-1 shadow-sm transition-transform duration-500 ${ease} ${
                  c === 1 && i === 0 ? "group-hover:translate-x-[105%]" : ""
                }`}
              >
                <p className="truncate text-[6.5px] font-semibold">{n}</p>
                <span className="mt-0.5 block h-1 w-3/4 rounded-full" style={{ background: tag, opacity: 0.55 }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </OdooShell>
  );
}

function OdooAccounting() {
  const cards = [
    { t: "Customer invoices", b: "12 to validate", bars: [40, 65, 50, 80, 72] },
    { t: "Vendor bills", b: "5 to pay", bars: [55, 35, 60, 45, 30] },
    { t: "Bank", b: "Reconcile 8 items", bars: [30, 50, 70, 60, 90] },
    { t: "Cash", b: "New transaction", bars: [60, 55, 40, 65, 58] },
  ];
  return (
    <OdooShell app="Accounting" menu={["Customers", "Vendors", "Reporting"]}>
      <div className="grid flex-1 grid-cols-2 gap-2">
        {cards.map((k, i) => (
          <div key={k.t} className="flex flex-col rounded-md bg-white p-2 shadow-sm">
            <p className="text-[8px] font-semibold">{k.t}</p>
            <div className="mt-1 flex flex-1 items-end gap-[3px]">
              {k.bars.map((h, j) => (
                <span
                  key={j}
                  className={`flex-1 origin-bottom rounded-t-[2px] bg-[#714b67] transition-transform duration-700 ${ease} group-hover:scale-y-110`}
                  style={{ height: `${h}%`, opacity: 0.25 + j * 0.15, transitionDelay: `${(i * 5 + j) * 25}ms` }}
                />
              ))}
            </div>
            <span className="mt-1.5 self-start rounded-[3px] bg-[#714b67] px-1.5 py-0.5 text-[6.5px] font-semibold text-white">{k.b}</span>
          </div>
        ))}
      </div>
    </OdooShell>
  );
}

function ShopPreview() {
  const items = [
    { n: "Canvas backpack", p: "850", ph: "backpack" },
    { n: "White sneakers", p: "1,900", ph: "sneakers" },
    { n: "Classic watch", p: "2,400", ph: "watch" },
    { n: "Headphones", p: "1,650", ph: "headphones" },
    { n: "Travel pack", p: "990", ph: "backpack2" },
    { n: "Runner shoes", p: "2,100", ph: "sneakers2" },
  ] as const;
  return (
    <Chrome bg="#ffffff" bar="#f1f1f1">
      <div className="flex h-full flex-col p-3 text-[#16161a]">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold tracking-tight">Nile Store</p>
          <span className="flex gap-2.5 text-[7px] opacity-60">
            <span>New in</span>
            <span>Bags</span>
            <span>Shoes</span>
            <span>Sale</span>
          </span>
          <div className="relative">
            <span className="block h-3.5 w-4 rounded-[3px] border-[1.5px] border-[#16161a]" />
            <span className="absolute -top-1.5 -right-2 grid size-3.5 place-items-center rounded-full bg-[#ff6b35] text-[7px] font-bold text-white transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-125">
              3
            </span>
          </div>
        </div>
        <div className="mt-2 grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-1.5">
          {items.map((it) => (
            <div key={it.n} className="flex min-h-0 flex-col">
              <div className="min-h-0 flex-1 overflow-hidden rounded-md bg-[#f3f3f3]">
                <Photo name={it.ph} w={200} className={`transition-transform duration-500 ${ease} group-hover:scale-110`} />
              </div>
              <div className="mt-0.5 flex justify-between text-[6.5px]">
                <span className="truncate">{it.n}</span>
                <span className="font-semibold">{it.p}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function ShopProduct() {
  return (
    <Chrome bg="#ffffff" bar="#f1f1f1">
      <div className="flex h-full gap-3 p-3 text-[#16161a]">
        <div className="flex w-[48%] flex-col gap-1.5">
          <div className="min-h-0 flex-1 overflow-hidden rounded-md bg-[#f3f3f3]">
            <Photo name="backpack" w={360} className={`transition-transform duration-700 ${ease} group-hover:scale-105`} />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {(["backpack", "backpack2", "sneakers"] as const).map((ph, i) => (
              <span key={ph} className={`block h-7 overflow-hidden rounded-[4px] ${i === 0 ? "ring-2 ring-[#16161a]" : ""}`}>
                <Photo name={ph} w={100} />
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col">
          <p className="text-[7px] opacity-50">Bags</p>
          <p className="text-[13px] leading-tight font-bold tracking-tight">Canvas backpack</p>
          <div className="mt-1 flex items-center gap-[3px]">
            {[0, 1, 2, 3, 4].map((i) => (
              <svg key={i} viewBox="0 0 24 24" className={`size-2 ${i < 4 ? "fill-[#ff6b35]" : "fill-black/15"}`} aria-hidden="true">
                <path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" />
              </svg>
            ))}
            <span className="ml-1 text-[6.5px] opacity-60">128 reviews</span>
          </div>
          <p className="mt-2 text-[13px] font-bold">EGP 850</p>
          <p className="mt-1 text-[7px] leading-snug opacity-65">Water-resistant canvas, padded laptop pocket, leather straps.</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="flex items-center gap-2 rounded-md border border-black/15 px-1.5 py-0.5 text-[8px]">
              <span>-</span>
              <span className="font-semibold">1</span>
              <span>+</span>
            </span>
            <span className="text-[6.5px] text-[#2f7d5b]">In stock, ships tomorrow</span>
          </div>
          <span className="mt-auto rounded-md bg-[#16161a] py-1.5 text-center text-[8px] font-semibold text-white transition-colors duration-300 group-hover:bg-[#ff6b35]">
            Add to cart
          </span>
        </div>
      </div>
    </Chrome>
  );
}

function ShopAdmin() {
  const orders = [
    { n: "#1042", c: "Mona A.", s: "Shipped", k: "bg-[#e3f3ea] text-[#2f7d5b]" },
    { n: "#1041", c: "Karim H.", s: "Paid", k: "bg-[#e6eefc] text-[#3c6fd6]" },
    { n: "#1040", c: "Sara M.", s: "Pending", k: "bg-[#fdf0dc] text-[#b56d12]" },
    { n: "#1039", c: "Omar T.", s: "Shipped", k: "bg-[#e3f3ea] text-[#2f7d5b]" },
  ];
  return (
    <Chrome bg="#f5f5f7" bar="#ebebee">
      <div className="flex h-full text-[#16161a]">
        <div className="flex w-[20%] flex-col gap-1.5 bg-[#16161a] p-2 text-[7px] text-white/60">
          <span className="mb-1 text-[9px] font-bold text-white">Store</span>
          <span className="rounded-[3px] bg-white/15 px-1 py-[2px] text-white">Orders</span>
          <span className="px-1">Products</span>
          <span className="px-1">Customers</span>
          <span className="px-1">Settings</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {[
              ["Orders today", "38"],
              ["Revenue", "EGP 31k"],
              ["New customers", "12"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-md bg-white p-1.5 shadow-sm">
                <p className="text-[6.5px] opacity-60">{k}</p>
                <p className="text-[11px] font-bold">{v}</p>
              </div>
            ))}
          </div>
          <div className="flex-1 rounded-md bg-white p-1.5 shadow-sm">
            {orders.map((o, i) => (
              <div
                key={o.n}
                className={`flex items-center justify-between border-b border-black/5 px-1 py-[5px] text-[7px] transition-transform duration-500 ${ease} group-hover:translate-x-0.5`}
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="font-semibold">{o.n}</span>
                <span className="opacity-70">{o.c}</span>
                <span className={`rounded-full px-1.5 text-[6px] font-semibold ${o.k}`}>{o.s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* First Man barber shop, shown with sample photos. */
const gold = "#d6b479";

function BarberHome() {
  return (
    <Chrome bg="#121211" bar="#1c1c1a" dark>
      <div className="relative h-full overflow-hidden text-[#f2ede4]">
        <Photo name="barberCut" w={640} className={`absolute inset-0 transition-transform duration-[1200ms] ${ease} group-hover:scale-105`} position="60% 30%" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(18_18_17/0.95)_0%,rgb(18_18_17/0.75)_45%,rgb(18_18_17/0.15)_100%)]" />
        <div className="relative flex h-full flex-col p-3.5">
          <div className="flex items-center justify-between text-[7.5px]">
            <span className="font-serif text-[11px] tracking-[0.12em]" style={{ color: gold }}>
              FIRST MAN
            </span>
            <span className="flex gap-2.5 opacity-80">
              <span>Services</span>
              <span>Barbers</span>
              <span>Gallery</span>
              <span>Contact</span>
            </span>
          </div>
          <p className="mt-5 font-serif text-[22px] leading-[1.02]">
            Sharp cuts,
            <br />
            classic shaves
          </p>
          <p className="mt-1.5 max-w-[48%] text-[7.5px] leading-snug opacity-80">Walk in looking good, walk out looking better. Book your chair online.</p>
          <div className="mt-auto flex items-center gap-2">
            <span className="rounded-full px-2.5 py-1 text-[8px] font-semibold text-[#121211]" style={{ background: gold }}>
              Book a chair
            </span>
            <span className="text-[7px] underline underline-offset-2 opacity-85">See prices</span>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

function BarberBooking() {
  const barbers = [
    { n: "Ahmed", ph: "man" },
    { n: "Youssef", ph: "man2" },
    { n: "Karim", ph: "man3" },
  ] as const;
  return (
    <Chrome bg="#121211" bar="#1c1c1a" dark>
      <div className="flex h-full gap-3 p-3 text-[#f2ede4]">
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="font-serif text-[14px]">Book your chair</p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[
              ["Haircut", "45 min"],
              ["Beard trim", "20 min"],
              ["Cut and shave", "60 min"],
            ].map(([n, t], i) => (
              <div key={n} className={`rounded-md border p-1.5 ${i === 0 ? "border-[#d6b479] bg-[#d6b479]/10" : "border-white/10"}`}>
                <p className="text-[7.5px] font-semibold">{n}</p>
                <p className="text-[6.5px] opacity-60">{t}</p>
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-[7px] opacity-60">Pick your barber</p>
          <div className="mt-1 flex gap-2.5">
            {barbers.map((b, i) => (
              <span key={b.n} className="flex flex-col items-center gap-0.5">
                <span
                  className={`block size-8 overflow-hidden rounded-full transition-transform duration-500 ${ease} ${i === 1 ? "ring-2 ring-[#d6b479] ring-offset-2 ring-offset-[#121211] group-hover:scale-110" : "opacity-70"}`}
                >
                  <Photo name={b.ph} w={96} />
                </span>
                <span className="text-[6.5px]">{b.n}</span>
              </span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-5 gap-1">
            {["11:00", "12:00", "13:30", "15:00", "17:30"].map((t, i) => (
              <span
                key={t}
                className={`rounded-[4px] py-1 text-center text-[6.5px] ${i === 2 ? "font-semibold text-[#121211]" : "border border-white/10"}`}
                style={i === 2 ? { background: gold } : undefined}
              >
                {t}
              </span>
            ))}
          </div>
          <span className="mt-auto rounded-md py-1 text-center text-[8px] font-semibold text-[#121211]" style={{ background: gold }}>
            Confirm, Thursday 13:30
          </span>
        </div>
        <div className="w-[34%] overflow-hidden rounded-md">
          <Photo name="barberChair" w={240} className={`transition-transform duration-1000 ${ease} group-hover:scale-110`} />
        </div>
      </div>
    </Chrome>
  );
}

function BarberServices() {
  const services = [
    ["Haircut", "250"],
    ["Beard trim", "120"],
    ["Hot towel shave", "180"],
    ["Haircut and beard", "330"],
    ["Kids cut", "150"],
  ];
  return (
    <Chrome bg="#f2ede4" bar="#e6dfd3">
      <div className="flex h-full gap-3 p-3.5 text-[#121211]">
        <div className="flex w-[42%] flex-col gap-1.5">
          <div className="min-h-0 flex-1 overflow-hidden rounded-sm">
            <Photo name="barberRazor" w={300} className={`transition-transform duration-1000 ${ease} group-hover:scale-105`} />
          </div>
          <div className="h-[34%] overflow-hidden rounded-sm">
            <Photo name="barberTools" w={300} />
          </div>
        </div>
        <div className="flex flex-1 flex-col">
          <p className="font-serif text-[16px]">Services</p>
          <p className="text-[7px] opacity-60">Prices in EGP</p>
          <div className="mt-2">
            {services.map(([n, p], i) => (
              <div
                key={n}
                className={`flex items-baseline gap-1 py-[4px] text-[8px] transition-transform duration-500 ${ease} group-hover:translate-x-1`}
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span>{n}</span>
                <span className="mb-[2px] flex-1 border-b border-dotted border-[#121211]/30" />
                <span className="font-semibold tabular-nums">{p}</span>
              </div>
            ))}
          </div>
          <span className="mt-auto self-start rounded-full bg-[#121211] px-2.5 py-1 text-[7.5px] font-semibold text-[#f2ede4]">Book now</span>
        </div>
      </div>
    </Chrome>
  );
}

const green = "#0f9d6b";

function AppHome() {
  return (
    <Scaled>
      <PhonePair>
        <Phone bg="#ffffff">
          <div className="flex flex-1 flex-col px-2.5 text-[#14201b]">
            <p className="text-[7px] opacity-60">Deliver to Home</p>
            <p className="text-[11px] font-bold tracking-[-0.03em]">Hungry, Sara?</p>
            <span className="mt-1.5 rounded-full bg-[#f1f4f2] px-2 py-1 text-[7px] opacity-60">Search food or shops</span>
            <div className="mt-1.5 flex gap-1">
              {["Food", "Grocery", "Pharmacy"].map((c, i) => (
                <span key={c} className={`rounded-full px-1.5 py-[2px] text-[6.5px] font-semibold ${i === 0 ? "text-white" : "bg-[#f1f4f2]"}`} style={i === 0 ? { background: green } : undefined}>
                  {c}
                </span>
              ))}
            </div>
            {[
              ["Burger Lab", "20 min", "burger"],
              ["Green Bowl", "25 min", "bowl"],
            ].map(([n, t, c], i) => (
              <div key={n} className="mt-1.5 overflow-hidden rounded-lg border border-black/5">
                <span className={`block h-9 overflow-hidden transition-transform duration-500 ${ease} group-hover:scale-105`} style={{ transitionDelay: `${i * 80}ms` }}>
                  <Photo name={c as PhotoName} w={240} />
                </span>
                <div className="flex justify-between px-1.5 py-1 text-[7px]">
                  <span className="font-semibold">{n}</span>
                  <span className="opacity-60">{t}</span>
                </div>
              </div>
            ))}
            <div className="mt-auto mb-1.5 flex justify-around text-[6px] opacity-60">
              <span className="font-bold opacity-100" style={{ color: green }}>Home</span>
              <span>Orders</span>
              <span>Profile</span>
            </div>
          </div>
        </Phone>
        <Phone bg="#e8efe9">
          <div className="relative flex flex-1 flex-col overflow-hidden text-[#14201b]">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.05)_1px,transparent_1px),linear-gradient(rgb(0_0_0/0.05)_1px,transparent_1px)] bg-[size:16px_16px]" />
            <svg viewBox="0 0 110 150" className="absolute inset-x-0 top-2 h-[150px] w-full">
              <path d="M20 130 C 30 90, 80 100, 70 60 S 90 20, 88 14" fill="none" stroke={green} strokeWidth="3" strokeDasharray="5 4" strokeLinecap="round" />
              <circle cx="88" cy="14" r="5" fill="#14201b" />
              <circle cx="20" cy="130" r="5" fill={green} />
            </svg>
            <span className={`absolute top-[74px] left-[62px] grid size-5 place-items-center rounded-full bg-white shadow transition-transform duration-1000 ${ease} group-hover:-translate-y-6 group-hover:translate-x-2`}>
              <span className="size-2.5 rounded-full" style={{ background: green }} />
            </span>
            <div className="relative mt-auto rounded-t-xl bg-white p-2">
              <p className="text-[9px] font-bold">Arriving in 12 min</p>
              <div className="mt-1 h-1 rounded-full bg-[#f1f4f2]">
                <span className={`block h-1 w-2/3 rounded-full transition-all duration-1000 ${ease} group-hover:w-5/6`} style={{ background: green }} />
              </div>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="size-5 rounded-full bg-[#d9b48a]" />
                <span className="flex-1 text-[7px]">
                  <span className="block font-semibold">Ahmed, your rider</span>
                  <span className="opacity-60">On a scooter</span>
                </span>
              </div>
            </div>
          </div>
        </Phone>
      </PhonePair>
    </Scaled>
  );
}

function AppOrder() {
  return (
    <Scaled>
      <PhonePair>
        <Phone bg="#ffffff">
          <div className="flex flex-1 flex-col text-[#14201b]">
            <span className={`mx-2.5 block h-20 overflow-hidden rounded-lg transition-transform duration-700 ${ease} group-hover:scale-[1.04]`}>
              <Photo name="burger2" w={260} />
            </span>
            <div className="flex flex-1 flex-col px-2.5 pt-2">
              <p className="text-[11px] font-bold tracking-[-0.03em]">Double smash burger</p>
              <p className="text-[7px] opacity-60">Two beef patties, cheddar, house sauce</p>
              <p className="mt-1.5 text-[8px] font-semibold">Size</p>
              <div className="mt-1 grid grid-cols-3 gap-1">
                {["Small", "Medium", "Large"].map((s, i) => (
                  <span key={s} className={`rounded-md border py-0.5 text-center text-[6.5px] ${i === 1 ? "font-semibold text-white" : "border-black/10"}`} style={i === 1 ? { background: green, borderColor: green } : undefined}>
                    {s}
                  </span>
                ))}
              </div>
              <span className="mt-auto mb-3 rounded-full py-1 text-center text-[7.5px] font-semibold text-white" style={{ background: green }}>
                Add to cart, EGP 240
              </span>
            </div>
          </div>
        </Phone>
        <Phone bg="#f6f8f7">
          <div className="flex flex-1 flex-col px-2.5 text-[#14201b]">
            <p className="text-[11px] font-bold tracking-[-0.03em]">Your cart</p>
            {[
              ["Double smash", "240", "burger2"],
              ["Fries", "60", "fries"],
              ["Milkshake", "90", "shake"],
            ].map(([n, p, c]) => (
              <div key={n} className="mt-1.5 flex items-center gap-1.5 rounded-lg bg-white p-1">
                <span className="block size-6 overflow-hidden rounded-md">
                  <Photo name={c as PhotoName} w={80} />
                </span>
                <span className="flex-1 text-[7px] font-semibold">{n}</span>
                <span className="text-[7px]">{p}</span>
              </div>
            ))}
            <div className="mt-2 flex justify-between text-[8px] font-bold">
              <span>Total</span>
              <span>EGP 390</span>
            </div>
            <span className="mt-auto mb-3 rounded-full py-1 text-center text-[7.5px] font-semibold text-white" style={{ background: green }}>
              Place order
            </span>
          </div>
        </Phone>
      </PhonePair>
    </Scaled>
  );
}

function AppAccount() {
  return (
    <Scaled>
      <PhonePair>
        <Phone bg="#ffffff">
          <div className="flex flex-1 flex-col px-2.5 text-[#14201b]">
            <p className="text-[11px] font-bold tracking-[-0.03em]">Orders</p>
            {[
              ["Burger Lab", "On the way", true],
              ["Green Bowl", "Delivered", false],
              ["City Pharmacy", "Delivered", false],
              ["Fresh Market", "Delivered", false],
            ].map(([n, s, live]) => (
              <div key={n as string} className="mt-1.5 flex items-center justify-between rounded-lg border border-black/5 px-1.5 py-1">
                <span className="text-[7px] font-semibold">{n}</span>
                <span className={`rounded-full px-1.5 text-[6px] font-semibold ${live ? "text-white" : "bg-[#f1f4f2]"}`} style={live ? { background: green } : undefined}>
                  {s}
                </span>
              </div>
            ))}
          </div>
        </Phone>
        <Phone bg="#f6f8f7">
          <div className="flex flex-1 flex-col items-center px-2.5 text-[#14201b]">
            <span className="mt-2 size-10 rounded-full bg-[#d9b48a]" />
            <p className="mt-1.5 text-[10px] font-bold">Sara Ali</p>
            <p className="text-[6.5px] opacity-60">12 orders</p>
            {["Notifications", "Dark mode", "Arabic"].map((l, i) => (
              <div key={l} className="mt-1.5 flex w-full items-center justify-between rounded-lg bg-white px-1.5 py-1 text-[7px]">
                <span>{l}</span>
                <span className={`relative h-2.5 w-4.5 rounded-full transition-colors duration-500 ${i === 1 ? "bg-black/15 group-hover:bg-[#0f9d6b]" : "bg-[#0f9d6b]"}`}>
                  <span className={`absolute top-[1px] size-2 rounded-full bg-white transition-all duration-500 ${i === 1 ? "left-[1px] group-hover:left-[9px]" : "left-[9px]"}`} />
                </span>
              </div>
            ))}
            <span className="mt-auto mb-3 text-[7px] text-[#c2412d]">Sign out</span>
          </div>
        </Phone>
      </PhonePair>
    </Scaled>
  );
}

/* Roma Design House and First Man Salon System: real screenshots of the live sites. */
function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <Chrome bg="#080e1a" bar="#111a2b" dark>
      {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot inside a scaled frame */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`h-full w-full object-cover object-top transition-transform duration-1000 ${ease} group-hover:scale-[1.03]`}
      />
    </Chrome>
  );
}

function RomaHome() {
  return <Shot src="/work/roma/home.jpg" alt="Roma Design House home page" />;
}

function RomaDesigns() {
  return <Shot src="/work/roma/designs.jpg" alt="Gallery of villa designs on the Roma Design House site" />;
}

function RomaApartment() {
  return <Shot src="/work/roma/apartment.jpg" alt="A furnished 3D apartment seen from above, beside the list of services" />;
}

function RomaCompare() {
  return <Shot src="/work/roma/compare.jpg" alt="Slider comparing a 2D drawing with the 3D design" />;
}

function RomaPhone() {
  const fill = "-mt-4 h-[calc(100%+16px)] w-full object-cover object-top";
  return (
    <Scaled>
      <PhonePair>
        <Phone bg="#303a43">
          {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
          <img src="/work/roma/phone-home.jpg" alt="Roma Design House home page on a phone" loading="lazy" decoding="async" className={fill} draggable={false} />
        </Phone>
        <Phone bg="#111f2b">
          {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
          <img src="/work/roma/phone-designs.jpg" alt="Villa designs on a phone" loading="lazy" decoding="async" className={fill} draggable={false} />
        </Phone>
      </PhonePair>
    </Scaled>
  );
}

function FmLogin() {
  return <Shot src="/work/firstman/login.jpg" alt="First Man Salon System sign-in page" />;
}

function FmLoginMobile() {
  return (
    <Scaled>
      <PhonePair>
        <Phone bg="#080e1a">
          {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
          <img src="/work/firstman/login-mobile.jpg" alt="Sign-in page on a phone" className="-mt-4 h-[calc(100%+16px)] w-full object-cover object-top" draggable={false} />
        </Phone>
      </PhonePair>
    </Scaled>
  );
}

const map: Record<string, () => React.ReactElement> = {
  roma: RomaHome,
  fmsystem: FmLogin,
  barber: BarberHome,
  mobile: AppHome,
  erp: ErpPreview,
  odoo: OdooPreview,
  shop: ShopPreview,
};

export function ProjectPreview({ id }: { id: string }) {
  const P = map[id];
  return P ? <P /> : null;
}

export const projectScreens: Record<string, Screen[]> = {
  roma: [
    { label: "Home", C: RomaHome },
    { label: "Designs", C: RomaDesigns },
    { label: "3D apartment", C: RomaApartment },
    { label: "2D to 3D", C: RomaCompare },
    { label: "On a phone", C: RomaPhone },
  ],
  fmsystem: [
    { label: "Sign in", C: FmLogin },
    { label: "Sign in on a phone", C: FmLoginMobile },
  ],
  barber: [
    { label: "Home", C: BarberHome },
    { label: "Booking", C: BarberBooking },
    { label: "Services", C: BarberServices },
  ],
  mobile: [
    { label: "Home and tracking", C: AppHome },
    { label: "Item and cart", C: AppOrder },
    { label: "Orders and profile", C: AppAccount },
  ],
  erp: [
    { label: "Dashboard", C: ErpPreview },
    { label: "Inventory", C: ErpInventory },
    { label: "Invoice", C: ErpInvoice },
  ],
  odoo: [
    { label: "Apps", C: OdooPreview },
    { label: "Sales pipeline", C: OdooPipeline },
    { label: "Accounting", C: OdooAccounting },
  ],
  shop: [
    { label: "Store", C: ShopPreview },
    { label: "Product page", C: ShopProduct },
    { label: "Admin dashboard", C: ShopAdmin },
  ],
};
