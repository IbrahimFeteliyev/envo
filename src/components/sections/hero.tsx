import { ArrowDown, ArrowUpRight, BadgeCheck, BellRing } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { AccentText } from "@/components/ui/accent-text";
import { Icon } from "@/components/ui/icon";
import { HeroStage, type StageLayer } from "@/components/visuals/hero-stage";
import {
  BrowserFrame,
  ChatScreen,
  DashboardScreen,
  HealthScreen,
  Panel,
  PhoneFrame,
  ShopScreen,
  type Palette,
} from "@/components/visuals/mockups";
import { Capsule, GlassCube, Orb, Ring } from "@/components/visuals/shapes";
import { getServices } from "@/content";
import { getI18n } from "@/i18n/get-dictionary";
import { href } from "@/i18n/routing";
import { StarterBar } from "./starter-bar";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** Neutral mockup palettes — generic "your brand" screens, not client work. */
const palettes: Record<"shop" | "booking" | "crm" | "chat", Palette> = {
  shop: { brand: "#e8890c", surface: "#fbf1e1", ink: "#3a2306" },
  booking: { brand: "#0b7f86", surface: "#dff0f0", ink: "#06292c" },
  crm: { brand: "#0e8f7e", surface: "#e3f4f0", ink: "#06302a" },
  chat: { brand: "#5b4bff", surface: "#ecebff", ink: "#17124d" },
};

export async function Hero() {
  const { locale, t } = await getI18n();
  const h = t.home.hero;
  const s = t.home.stage;
  const services = getServices(locale);

  const layers: StageLayer[] = [
    {
      id: "ring",
      depth: -0.6,
      order: 6,
      className: "hidden md:block right-[17%] top-[-13%] size-[12em]",
      node: <Ring className="size-full" color="#7c5cff" thickness="30%" />,
      float: { duration: 14, distance: -10 },
    },
    {
      id: "browser",
      depth: 0,
      order: 0,
      className: "hidden md:block left-[20%] top-[2%] w-[58em]",
      node: (
        <BrowserFrame url={s.url}>
          <ShopScreen palette={palettes.shop} brandName={s.shopBrand} title={s.shopTitle} cta={s.shopCta} />
        </BrowserFrame>
      ),
    },
    {
      id: "phone",
      depth: 0.8,
      order: 1,
      className: "left-[5%] top-[5%] h-[40em] w-[19em] md:left-[5%] md:top-[19%] md:h-[35.5em] md:w-[17em]",
      node: (
        <PhoneFrame className="h-full">
          <HealthScreen palette={palettes.booking} greeting={s.appGreeting} heading={s.appHeading} next={s.appNext} doctor={s.appDoctor} />
        </PhoneFrame>
      ),
    },
    {
      id: "dashboard",
      depth: 0.5,
      order: 2,
      className: "hidden md:block right-[2.5%] top-[7%] w-[23em]",
      node: (
        <Panel>
          <DashboardScreen palette={palettes.crm} title={s.crmTitle} revenueLabel={s.crmRevenue} />
        </Panel>
      ),
    },
    {
      id: "chat",
      depth: 1,
      order: 3,
      className: "right-[3%] top-[32%] h-[24em] w-[27em] md:right-[7%] md:top-[50%] md:h-[22em] md:w-[24em]",
      node: (
        <Panel className="h-full">
          <ChatScreen
            palette={palettes.chat}
            title={s.chatTitle}
            status={s.chatOnline}
            user={s.chatUser}
            bot={s.chatBot}
            input={s.chatInput}
          />
        </Panel>
      ),
    },
    {
      id: "chip-lead",
      depth: 1.5,
      order: 4,
      className: "right-[6%] top-[6%] md:left-[10.5%] md:right-auto md:top-[10%]",
      node: (
        <Panel className="flex items-center gap-[0.8em] py-[0.8em] pl-[0.8em] pr-[1.4em]">
          <span className="grid size-[2.6em] place-items-center rounded-full bg-mint text-mint-ink">
            <BellRing className="size-[1.2em]" />
          </span>
          <span>
            <span className="block text-[0.75em] text-muted">{s.chipLead}</span>
            <span className="block text-[1.05em] font-semibold leading-tight tracking-[-0.02em]">{s.chipLeadValue}</span>
          </span>
        </Panel>
      ),
      float: { duration: 8, distance: -9, rotate: -2 },
    },
    {
      id: "chip-demo",
      depth: 1.3,
      order: 5,
      className: "hidden md:block left-[31%] bottom-[3%]",
      node: (
        <Panel className="flex items-center gap-[0.8em] py-[0.7em] pl-[0.7em] pr-[1.3em]">
          <span className="grid size-[2.6em] place-items-center rounded-full bg-accent-soft text-accent-strong">
            <BadgeCheck className="size-[1.25em]" />
          </span>
          <span className="text-[0.95em] font-semibold tracking-[-0.02em]">{s.chipDemo}</span>
        </Panel>
      ),
      float: { duration: 9, distance: -8, rotate: 1.5 },
    },
    {
      id: "chip-ai",
      depth: 1.6,
      order: 6,
      className: "left-[33%] bottom-[2%] md:left-auto md:right-[1.5%] md:bottom-auto md:top-[46.5%]",
      node: (
        <Panel className="flex items-center gap-[0.6em] rounded-full py-[0.6em] pl-[0.7em] pr-[1.1em]">
          <span className="size-[0.7em] animate-pulse-ring rounded-full bg-emerald-500" />
          <span className="text-[0.85em] font-medium">{s.chipAi}</span>
        </Panel>
      ),
      float: { duration: 7, distance: -7 },
    },
    {
      id: "orb",
      depth: 1.2,
      order: 7,
      className: "right-[12%] top-[19%] size-[6em] md:left-[4.5%] md:right-auto md:top-[-3%] md:size-[7em]",
      node: <Orb className="size-full" />,
      float: { duration: 9, distance: -16 },
    },
    {
      id: "cube",
      depth: 1.4,
      order: 8,
      className: "hidden md:block left-[1%] bottom-[2%]",
      node: <GlassCube size={6.5} />,
      float: { duration: 12, distance: -10 },
    },
    {
      id: "capsule",
      depth: 0.9,
      order: 9,
      className: "hidden md:block right-[1%] bottom-[4%] h-[3.4em] w-[10em]",
      node: <Capsule className="size-full -rotate-[24deg]" />,
      float: { duration: 13, distance: -12 },
    },
  ];

  return (
    <section className="relative overflow-x-clip pb-10 pt-32 md:pb-16 md:pt-40" aria-labelledby="hero-title">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial absolute inset-x-0 top-0 h-[760px] opacity-80" />
        <div className="absolute left-1/2 top-[-12rem] h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_75_43/0.13),transparent)]" />
        <div className="absolute right-[-12rem] top-[28rem] h-[30rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(109_74_255/0.09),transparent)]" />
        <div className="absolute left-[-14rem] top-[38rem] h-[28rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(51_85_224/0.07),transparent)]" />
      </div>

      <div className="container-x relative text-center">
        <div className="fade-up" style={i(0)}>
          <Link
            href={href(locale, "contact")}
            className="group inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[0.8rem] sm:text-sm text-body shadow-pill ring-1 ring-black/[0.06] transition hover:text-ink hover:shadow-card"
          >
            <span className="grid size-6 place-items-center rounded-full bg-mint">
              <span className="size-2 animate-pulse-ring rounded-full bg-emerald-500" />
            </span>
            {h.badge}
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <h1 id="hero-title" className="text-display mx-auto mt-8 max-w-[15ch] text-ink">
          <span className="line-mask">
            <span style={i(0)}>{h.titleLine1}</span>
          </span>
          <span className="line-mask">
            <span style={i(1)}>
              <AccentText text={h.titleLine2} accentClassName="text-accent" />
            </span>
          </span>
        </h1>

        <p className="fade-up text-lead mx-auto mt-7 max-w-2xl text-muted" style={i(2)}>
          {h.subtitle}
        </p>

        <div className="fade-up relative z-30 mt-10" style={i(3)}>
          <StarterBar
            contactHref={href(locale, "contact")}
            services={[
              ...services.map((sv) => ({ value: sv.id, label: sv.shortTitle, icon: <Icon name={sv.icon} className="size-5" /> })),
            ]}
            budgets={t.form.budgetOptions}
            timelines={t.form.timelineOptions}
            labels={{ ...t.home.starter }}
          />
        </div>

        <div className="fade-up mt-7 flex justify-center" style={i(4)}>
          <a href="#demos" className="group inline-flex items-center gap-2 text-sm font-medium text-ink">
            <span className="grid size-6 place-items-center rounded-full bg-ink text-white">
              <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </span>
            {h.demosLink}
          </a>
        </div>
      </div>

      <div className="container-x relative mt-14 md:mt-16">
        <HeroStage layers={layers} className="mx-auto max-w-[78rem]" />
      </div>
    </section>
  );
}
