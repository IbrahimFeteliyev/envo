import { Activity, Handshake, Layers3, ShieldCheck, Target } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { AccentText } from "@/components/ui/accent-text";
import { Eyebrow } from "@/components/ui/section";
import { getI18n } from "@/i18n/get-dictionary";

const icons = [Target, Activity, Layers3, ShieldCheck, Handshake];

/** Why Envo — compact: heading on the left, five short principles on the right. */
export async function WhyUs() {
  const { t } = await getI18n();
  const w = t.home.why;

  return (
    <section id="why" className="defer-render bg-mist py-16 md:py-20" aria-labelledby="why-title">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal>
            <Eyebrow>{w.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="why-title" className="mt-4 text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em] text-ink md:text-[2.6rem]">
              <AccentText text={w.title} />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 max-w-sm text-muted">{w.subtitle}</p>
          </Reveal>
        </div>

        <Stagger as="ul" className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8">
          {w.items.map((item, i) => {
            const ItemIcon = icons[i % icons.length];
            return (
              <StaggerItem as="li" key={item.title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-ink ring-1 ring-line">
                  <ItemIcon className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold tracking-[-0.015em] text-ink">{item.title}</h3>
                  <p className="mt-1 text-[0.94rem] leading-relaxed text-muted">{item.text}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
