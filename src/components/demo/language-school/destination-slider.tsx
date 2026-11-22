"use client";

import { clsx } from "clsx";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { destinationImages } from "./data";
import { useDemo } from "./demo-context";
import { s } from "./styles";

/** Study-abroad destinations: photo with caption, prev/next and country tabs. */
export function DestinationSlider() {
  const { copy } = useDemo();
  const t = copy.abroad;
  const count = t.destinations.length;
  const [active, setActive] = useState(0);
  const d = t.destinations[active];

  return (
    <div className={s.slider} role="region" aria-roledescription={copy.courses.roleDescription} aria-label={t.sliderLabel}>
      <div className={s.destImage}>
        <Image
          key={destinationImages[active]}
          src={destinationImages[active]}
          alt={d.alt}
          fill
          sizes="(max-width: 900px) 92vw, 640px"
          className={s.destImg}
        />
        <div className={s.destShade} />
        <span className={s.destCity}>
          <MapPin size={14} aria-hidden="true" />
          {d.city}
        </span>
        <div className={s.destCaption} aria-live="polite">
          <p className={s.destText}>{d.text}</p>
          <h3 className={s.destName}>{d.name}</h3>
        </div>
        <div className={s.destControls}>
          <button type="button" className={`${s.iconButton} ${s.destControlBtn}`} onClick={() => setActive((active + count - 1) % count)} aria-label={t.prev}>
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" className={`${s.iconButton} ${s.destControlBtn}`} onClick={() => setActive((active + 1) % count)} aria-label={t.next}>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className={s.destTabs} role="group" aria-label={t.tabsLabel}>
        {t.destinations.map((item, i) => (
          <button
            key={item.name}
            type="button"
            className={clsx(s.destTab, i === active && s.destTabActive)}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <span className={s.destNumber}>0{i + 1}</span>
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
