import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
  useSpring,
} from "framer-motion";

// ─── local images from src/public ────────────────────────────────────────────
import heroImg from "@/public/hero.jpg";
import notebookImg from "@/public/notebook.jpg";
import writingImg from "@/public/writing.jpg";
import morningImg from "@/public/morning.jpg";
import phoneImg from "@/public/phone.jpg";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];
const SNAP = [0.25, 0.1, 0.25, 1] as [number, number, number, number];

const IMG = {
  hero: heroImg,
  notebook: notebookImg,
  writing: writingImg,
  morning: morningImg,
  phone: phoneImg,
};

// ─── reusable clip / reveal variants ─────────────────────────────────────────
const wipeUp = {
  hidden: { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)", y: 40, opacity: 0 },
  visible: (i = 0) => ({
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    y: 0,
    opacity: 1,
    transition: { duration: 0.85, delay: i * 0.1, ease: EASE },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: SNAP },
  }),
};

const wordUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.04, ease: SNAP },
  }),
};

const lineMask = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: EASE },
  }),
};

// ─── InView — trigger reveal sequence once a section arrives ─────────────────
function InView({
  children,
  className = "",
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  once?: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-110px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Nav ─────────────────────────────────────────────────────────────────────
function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y =
        document.documentElement.scrollTop ??
        document.body.scrollTop ??
        (window.scrollY || 0);
      setScrolled(y > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Index", href: "#index" },
    { label: "Manifesto", href: "#manifesto" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#waitlist" },
  ];

  const navText = scrolled ? "text-neutral-700 hover:text-black" : "text-white/85 hover:text-white";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[90] flex items-center justify-between px-6 sm:px-10 h-16 border-b transition-colors duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-[#ece8e2] shadow-[0_1px_0_rgba(0,0,0,0.05)]"
          : "bg-transparent border-transparent"
      }`}
    >
      <a
        href="#top"
        className={`font-display text-3xl italic tracking-[0.16em] uppercase font-[600] transition-colors duration-300 ${
          scrolled ? "text-black" : "text-white"
        }`}
      >
        Fermor
      </a>

      {/* desktop links */}
      <div className="hidden md:flex items-center gap-9">
        {links.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            className={`group inline-flex items-center gap-2 text-sm font-[500] tracking-[0.12em] uppercase ${navText}`}
          >
            <span className="font-mono text-[10px] text-neutral-400">{String(i + 1).padStart(2, "0")}</span>
            {link.label}
            <span className="opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
              →
            </span>
          </a>
        ))}
      </div>

      {/* desktop CTA */}
      <div className="hidden md:block">
        <a
          href="#waitlist"
          className={`text-sm font-[600] tracking-[0.08em] uppercase px-5 py-2.5 border transition-all duration-300 ${
            scrolled
              ? "border-black text-black hover:bg-black hover:text-white"
              : "border-white text-white hover:bg-white hover:text-black"
          }`}
        >
          Start today
        </a>
      </div>

      {/* mobile trigger */}
      <button
        className={`md:hidden p-1 transition-colors duration-300 ${scrolled ? "text-black" : "text-white"}`}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        <div className="w-6 space-y-[5px]">
          <span className={`block w-6 h-px bg-current transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-6 h-px bg-current transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-current transition-all duration-200 ${menuOpen ? "-rotate-45 translate-y-[-7px]" : ""}`} />
        </div>
      </button>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: SNAP }}
            className="absolute top-16 left-0 right-0 border-b border-[#0a0a0a] bg-[#0a0a0a] text-white px-6 py-6 flex flex-col gap-1 shadow-2xl"
          >
            <p className="text-[10px] font-mono text-neutral-400 tracking-widest mb-5">
              NAVIGATION — FERMOR
            </p>
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                custom={i}
                variants={lineMask}
                className="group border-b border-white/10 py-3 font-display text-2xl italic uppercase tracking-[0.04em] text-white hover:text-[#e34b2f]"
              >
                <span className="font-mono text-xs text-neutral-500">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-left">{link.label}</span>
                <span className="opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 text-[#e34b2f]">→</span>
              </motion.a>
            ))}
            <motion.a
              href="#waitlist"
              onClick={() => setMenuOpen(false)}
              custom={4}
              initial="hidden"
              animate="visible"
              variants={lineMask}
              className="mt-2 inline-flex items-center gap-2 text-base font-[600] tracking-[0.08em] uppercase text-white hover:text-[#e34b2f]"
            >
              Start today <span aria-hidden>→</span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
// ─── Waitlist Input ──────────────────────────────────────────────────────────
function WaitlistInput({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return submitted ? (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`text-sm font-[500] ${dark ? "text-white/80" : "text-black"}`}
    >
      You are on the list. Talk soon.
    </motion.p>
  ) : (
    <form
      className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        if (email) setSubmitted(true);
      }}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className={`flex-1 min-w-0 px-5 py-3.5 text-sm font-[400] outline-none border transition-colors ${
          dark
            ? "bg-transparent border-white/30 text-white placeholder:text-white/40 focus:border-white/60"
            : "bg-transparent border-black/30 text-black placeholder:text-black/40 focus:border-black"
        }`}
      />
      <button
        type="submit"
        className={`px-7 py-3.5 text-sm font-[600] tracking-[0.08em] uppercase transition-all duration-300 ${
          dark
            ? "bg-[#e34b2f] text-white hover:bg-white hover:text-black"
            : "bg-black text-white hover:bg-[#e34b2f]"
        }`}
      >
        Join
      </button>
    </form>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.6 });
  const imgOff = useTransform(smooth, [0, 1], ["0%", "-14%"]);
  const txtOff = useTransform(smooth, [0, 1], ["0%", "-42%"]);

  return (
    <section id="top" ref={ref} className="relative h-screen min-h-[720px] w-full overflow-hidden">
      {/* parallax image — moves slower than the text */}
      <motion.div className="absolute inset-0 -top-[5%] h-[114%]" style={{ y: imgOff }}>
        <img src={IMG.hero} alt="" className="w-full h-full object-cover object-[60%_18%]" />
        {/* minimal flat overlays for legibility — kept away from pure gradients */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-x-0 bottom-0 bg-black/70 h-1/2" />
      </motion.div>

      {/* content */}
      <motion.div className="relative z-10 w-full px-6 sm:px-10 pb-16 sm:pb-20" style={{ y: txtOff }}>
        <div className="max-w-7xl mx-auto">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="flex items-center gap-3 text-white/65 text-sm md:text-base tracking-[0.2em] uppercase"
          >
            <span className="w-10 h-px bg-[#e34b2f]" />
            Personal finance, editorial
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              variants={wipeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="font-display font-[500] text-white leading-[0.92] tracking-[-0.015em]"
              style={{ fontSize: "clamp(3.6rem, 13vw, 12rem)" }}
            >
              Give your money
              <br />
              <em className="italic text-[#e34b2f]">a direction.</em>
            </motion.h1>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_auto] items-end mt-10">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="text-white/70 text-lg sm:text-xl font-light max-w-md leading-relaxed"
            >
              See every pound clearly. Know exactly where you stand.
              Act with confidence, today and long-term.
            </motion.p>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}>
              <WaitlistInput dark />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// ─── Ticker / marquee strip ──────────────────────────────────────────────────
function Ticker() {
  const items = [
    "See everything",
    "Act clearly",
    "Grow steadily",
    "No spreadsheets",
    "Bank-level security",
    "Free to start",
  ];
  return (
    <div className="border-y border-[#ece8e2] py-4 overflow-hidden bg-[#f4f2ef]">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="flex gap-2 whitespace-nowrap"
      >
        {[...items, ...items].map((t, i) => (
          <div
            key={i}
            className="flex items-center gap-6 font-display font-[500] text-base md:text-2xl uppercase tracking-[0.16em] text-black"
          >
            <span className="font-mono text-sm text-neutral-500 mr-1">{String(i + 1).padStart(2, "0")}</span>
            {t}
            <span className="text-[#e34b2f] text-lg mx-2">✳</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
// ─── Manifesto — editorial statement with word reveal ───────────────────────
function Manifesto() {
  const words =
    "Fermor does not believe money should feel like fear. It believes money should feel like a direction, a story you write for the life you actually want."
      .split(" ");

  return (
    <section id="manifesto" className="bg-white py-32 md:py-44 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <InView>
          <p className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-neutral-500">
            <span className="w-8 h-px bg-black" /> 002 — Manifesto
          </p>
          <motion.h2
            variants={lineMask}
            custom={2}
            className="font-display font-[500] text-black mt-12 leading-[1.08] tracking-[-0.01em]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4.6rem)" }}
          >
            {words.map((w, i) => (
              <motion.span key={i} custom={i} variants={wordUp} className="inline-block mr-[0.26em]">
                {w}
              </motion.span>
            ))}
          </motion.h2>
        </InView>

        <div className="mt-16 grid md:grid-cols-2 gap-px bg-[#ece8e2]">
          {[
            {
              k: "01",
              t: "See the whole",
              d: "Every account, one clear picture. No more stitching spreadsheets together at midnight.",
            },
            {
              k: "02",
              t: "Decide with calm",
              d: "One next move surfaced at a time. Control is a habit, not a dashboard.",
            },
          ].map((c, i) => (
            <InView key={c.k}>
              <motion.div variants={fadeUp} custom={i} className="bg-white p-10 md:p-14 h-full">
                <p className="font-mono text-xs text-neutral-500 mb-8">{c.k}</p>
                <h3 className="font-display font-[500] italic text-3xl md:text-4xl text-black mb-5">{c.t}</h3>
                <p className="text-neutral-600 text-base md:text-lg font-light leading-relaxed">{c.d}</p>
              </motion.div>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}
// ─── SEQUENCE — shared sticky-scroll data ────────────────────────────────────
const SEQUENCE = [
  { num: "01", title: "Connect", cat: "everything", img: IMG.notebook, body: "all in one place" },
  { num: "02", title: "See", cat: "where you stand", img: IMG.writing, body: "clarity, finally" },
  { num: "03", title: "Choose", cat: "the next move", img: IMG.morning, body: "step by step" },
  { num: "04", title: "Watch", cat: "it compound", img: IMG.phone, body: "your future self" },
];

// ─── Index — pinned gallery, active row tracked by scroll, image on hover ────
function Index() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 30, mass: 0.9 });
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const lastIdx = useRef(0);

  useEffect(() => {
    const update = (v: number) => {
      const idx = Math.min(SEQUENCE.length - 1, Math.max(0, Math.floor(v * SEQUENCE.length)));
      if (idx !== lastIdx.current) {
        lastIdx.current = idx;
        setActive(idx);
        setPinned(null); // release any click-pin once you scroll again
      }
    };
    update(smooth.get());
    const unsub = smooth.on("change", update);
    return unsub;
  }, [smooth]);

  // click a row → stitch the image across instantly, no scrolling needed
  const choose = (i: number) => {
    setPinned(i);
    setHover(null);
  };

  const vis = hover !== null ? hover : pinned !== null ? pinned : active;

  return (
    <section
      id="index"
      ref={ref}
      className="bg-[#0a0a0a] text-white"
      style={{ height: `${SEQUENCE.length * 100}vh` }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]">
        {/* list */}
        <div className="flex flex-col justify-center px-6 lg:px-12 pt-20 bg-[#0a0a0a]">
          <p className="text-[10px] font-mono text-neutral-500 tracking-[0.3em] uppercase mb-8">
            003 — Index / how it works
          </p>
          {SEQUENCE.map((s, i) => {
            const isActive = vis === i;
            return (
              <a
                key={s.num}
                href="#work"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onClick={() => choose(i)}
                className={`group cursor-pointer border-b border-white/12 py-4 transition-colors duration-300 ${
                  isActive ? "text-white" : "text-neutral-500 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-5">
                  <span className={`font-mono text-xs ${isActive ? "text-[#e34b2f]" : "text-neutral-600"}`}>
                    {s.num}
                  </span>
                  <span
                    className={`font-display text-3xl md:text-5xl italic tracking-[-0.01em] transition-transform duration-300 ${
                      isActive ? "translate-x-2" : ""
                    }`}
                  >
                    {s.title}
                    <span className="text-[#e34b2f]/70"> {s.cat}</span>
                  </span>
                  <span
                    className={`ml-auto text-[#e34b2f] transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                    }`}
                  >
                    →
                  </span>
                </span>
              </a>
            );
          })}
        </div>

        {/* preview — clip reveal, image swaps with the active / hovered row */}
        <div className="relative overflow-hidden hidden md:block min-h-full">
          <AnimatePresence mode="wait">
            {/* curved reveal — an arc swipes up from the bottom-center across the whole screen */}
            <motion.div
              key={vis}
              initial={{ clipPath: "circle(0% at 50% 100%)", opacity: 0.3 }}
              animate={{ clipPath: "circle(180% at 50% 100%)", opacity: 1 }}
              exit={{ clipPath: "circle(0% at 50% 100%)", opacity: 0.3 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="absolute inset-0"
            >
              <img src={SEQUENCE[vis].img} alt="" className="w-full h-full object-cover" />
              <p
                className="absolute bottom-8 left-8 text-white/80 text-3xl"
                style={{ fontFamily: "var(--font-hand)" }}
              >
                {SEQUENCE[vis].body}
              </p>
              <div className="absolute top-6 left-6 font-mono text-xs text-white/60 tracking-widest">
                {SEQUENCE[vis].num} / {SEQUENCE.length}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
// ─── Showcase — oversized images & type, alternating order, clip reveals ─────
const ROWS = [
  {
    k: "01",
    label: "Dashboard",
    title: "Every pound, one view",
    body: "Fermor pulls every account into a single honest picture so you always know where you stand, with no spreadsheets and no guesswork.",
    img: IMG.writing,
    meta: "Consolidate · 3 min",
  },
  {
    k: "02",
    label: "Signal",
    title: "One move, timed right",
    body: "We surface the highest-leverage next step and hold you to it. Decide less, build more.",
    img: IMG.notebook,
    meta: "Clarify · weekly",
  },
  {
    k: "03",
    label: "Compound",
    title: "Progress you can see",
    body: "Net worth plotted week over week turns discipline into a habit that keeps itself.",
    img: IMG.morning,
    meta: "Grow · monthly",
  },
];

function ShowRow({ row, flipped }: { row: (typeof ROWS)[0]; flipped: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className="grid gap-10 md:grid-cols-12 items-center">
      {/* image */}
      <div className={`md:col-span-7 ${flipped ? "md:order-2" : ""}`}>
        <InView>
          <motion.div variants={wipeUp} className="relative overflow-hidden aspect-[4/3]">
            <motion.div className="absolute inset-0 -top-[5%] h-[110%]" style={{ y: imgY }}>
              <img src={row.img} alt="" className="w-full h-full object-cover" />
            </motion.div>
          </motion.div>
        </InView>
      </div>
      {/* text */}
      <div className={`md:col-span-5 ${flipped ? "md:order-1" : ""}`}>
        <InView>
          <p className="font-mono text-xs text-neutral-500 flex items-center gap-2">
            <span className="w-6 h-px bg-[#e34b2f]" /> {row.k} — {row.label}
          </p>
          <motion.h3
            variants={wipeUp}
            custom={1}
            className="font-display font-[500] italic text-4xl md:text-6xl text-black mt-8 leading-[0.95]"
          >
            {row.title}
          </motion.h3>
          <motion.p variants={fadeUp} custom={2} className="text-neutral-600 text-lg font-light leading-relaxed mt-6 max-w-md">
            {row.body}
          </motion.p>
          <motion.a
            variants={fadeUp}
            custom={3}
            href="#waitlist"
            className="mt-8 inline-flex items-center gap-3 border-b border-black pb-1 text-sm tracking-[0.1em] uppercase text-black hover:text-[#e34b2f]"
          >
            {row.meta} →
          </motion.a>
        </InView>
      </div>
    </div>
  );
}

function Showcase() {
  return (
    <section id="work" className="bg-[#f4f2ef] py-28 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500">004 — Work</p>
        <h2 className="font-display font-[500] italic text-5xl md:text-7xl text-black mt-10">How it works</h2>
        <div className="mt-16 space-y-20">
          {ROWS.map((r, i) => (
            <ShowRow key={r.k} row={r} flipped={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features — bold editorial list, hover flips background ──────────────────
function Features() {
  const items = [
    {
      n: "01",
      t: "One home for money",
      d: "Bank, savings, ISA, pension and cards in a single honest view.",
    },
    {
      n: "02",
      t: "Bank-level security",
      d: "Encrypted, regulated and designed for people who value privacy.",
    },
    {
      n: "03",
      t: "Built to be frictionless",
      d: "Setup in minutes, decisions in seconds, growth over years.",
    },
  ];
  return (
    <section className="bg-white py-28 border-t border-[#ece8e2]">
      <div className="max-w-6xl mx-auto px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500">005 — Essentials</p>
        <h2 className="font-display font-[500] text-5xl md:text-7xl text-black mt-10">Quiet power</h2>
        <div className="mt-16 divide-y divide-[#ece8e2]">
          {items.map((it, i) => (
            <InView key={it.n}>
              <motion.div
                variants={fadeUp}
                custom={i}
                className="group grid md:grid-cols-12 gap-6 py-10 md:items-baseline pr-6 transition-colors duration-300 hover:bg-[#f4f2ef]"
              >
                <div className="md:col-span-2 font-mono text-xs text-neutral-500">{it.n}</div>
                <div className="md:col-span-4 font-display italic text-3xl md:text-4xl text-black">{it.t}</div>
                <div className="md:col-span-5 text-neutral-600 font-light max-w-md leading-relaxed">{it.d}</div>
                <div className="md:col-span-1 text-[#e34b2f] text-2xl">→</div>
              </motion.div>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}
// ─── Statistics — oversized numerals ─────────────────────────────────────────
function Stats() {
  const stats = [
    { v: "£2.4bn", l: "Assets tracked" },
    { v: "180k+", l: "People on Fermor" },
    { v: "94%", l: "Feel more in control" },
    { v: "4.8", l: "App Store rating" },
  ];
  return (
    <section className="bg-[#0a0a0a] text-white py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500">Impact</p>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-8 border-t border-white/15 pt-10">
          {stats.map((s, i) => (
            <InView key={s.l}>
              <motion.div variants={fadeUp} custom={i}>
                <p className="font-display font-[500] text-white" style={{ fontSize: "clamp(3rem, 6vw, 6rem)" }}>
                  {s.v}
                </p>
                <p className="text-neutral-400 text-sm md:text-base font-light mt-4">{s.l}</p>
              </motion.div>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA — early access ──────────────────────────────────────────────────────
function CTA() {
  return (
    <section id="waitlist" className="bg-[#0a0a0a] text-white py-32 md:py-44 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-neutral-500">006 — Early access</p>
        <h2
          className="font-display font-[500] italic text-white mt-12"
          style={{ fontSize: "clamp(3rem, 9vw, 8rem)", lineHeight: 1 }}
        >
          The waitlist
          <br />
          is open.
        </h2>
        <div className="mt-12 flex justify-center">
          <WaitlistInput dark />
        </div>
        <p className="text-neutral-500 text-sm font-light mt-8">
          No credit card · FCA authorised · Cancel any time
        </p>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    { h: "Product", l: ["Features", "How it works", "Pricing", "Security"] },
    { h: "Company", l: ["About", "Blog", "Careers", "Press"] },
    { h: "Legal", l: ["Privacy", "Terms", "Cookies", "Regulatory"] },
  ];
  return (
    <footer className="border-t border-white/15 bg-[#0a0a0a] text-neutral-400 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 items-start">
          <div>
            <p className="font-display italic text-3xl text-white">Fermor</p>
            <p className="text-sm font-light mt-4 leading-relaxed">
              Building a better way to understand, act and grow financially.
            </p>
            <p className="mt-4 text-2xl text-neutral-500" style={{ fontFamily: "var(--font-hand)" }}>
              money, made human
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.h}>
              <p className="text-xs uppercase tracking-[0.2em] text-neutral-300 mb-4">{col.h}</p>
              <ul className="space-y-2.5">
                {col.l.map((x) => (
                  <li key={x}>
                    <a href="#" className="text-neutral-400 font-light hover:text-[#e34b2f] transition-colors">
                      {x}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 flex flex-col md:flex-row justify-between gap-4 text-xs text-neutral-500 border-t border-white/10">
          <span>© 2026 Fermor Ltd. FCA authorised and regulated.</span>
          <span>Your capital is at risk.</span>
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="bg-white">
      <Nav />
      <Hero />
      <Ticker />
      <Manifesto />
      <Index />
      <Showcase />
      <Features />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}