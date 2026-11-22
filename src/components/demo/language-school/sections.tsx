import { clsx } from "clsx";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock,
  Compass,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  NotebookPen,
  Phone,
  Sparkles,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { DemoProps } from "../types";
import type { Copy } from "./content";
import { fill } from "./content";
import { CourseCarousel } from "./course-carousel";
import { IMG, benefitColors, courseThemes, heroChips, marqueeStars } from "./data";
import { OpenModalButton } from "./demo-context";
import { DestinationSlider } from "./destination-slider";
import { FaqList } from "./faq-list";
import { s } from "./styles";
import { SignupForm } from "./signup-form";
import { Wordmark } from "./wordmark";

function Eyebrow({ children, className }: { children: string; className?: string }) {
  return (
    <p className={clsx(s.eyebrow, className)}>
      <span className={s.eyebrowLine} aria-hidden="true" />
      {children}
    </p>
  );
}

/* ───────── Topbar (scrolls away; the header below it is sticky) ───────── */

export function Topbar({ copy, badge }: { copy: Copy; badge: string }) {
  const t = copy.topbar;
  return (
    <div className={s.topbar}>
      <div className={`${s.container} ${s.topbarInner}`}>
        <div className={s.topbarGroup}>
          <span className={s.topbarItem}>
            <Phone size={13} aria-hidden="true" />
            {t.phoneLabel} <b>{t.phoneValue}</b>
          </span>
          <span className={s.topbarItem}>
            <Mail size={13} aria-hidden="true" />
            {t.emailLabel} <b>{t.emailValue}</b>
          </span>
          <span className={`${s.topbarItem} ${s.topbarHours}`}>
            <Clock size={13} aria-hidden="true" />
            {t.hours}
          </span>
        </div>
        <span className={s.topbarNote}>
          <span className={s.badge}>{badge}</span>
          {t.note}
        </span>
      </div>
    </div>
  );
}

/* ───────── Hero ───────── */

export function Hero({ copy }: { copy: Copy }) {
  const t = copy.hero;
  const chipClass = [s.chip1, s.chip2, s.chip3, s.chip4];
  return (
    <section id="ls-hero" className={s.hero} aria-labelledby="ls-hero-title">
      <div className={`${s.heroBlob} ${s.heroBlob1}`} aria-hidden="true" />
      <div className={`${s.heroBlob} ${s.heroBlob2}`} aria-hidden="true" />
      <div className={s.heroPattern} aria-hidden="true" />

      <div className={`${s.container} ${s.heroContainer}`}>
        <div className={s.heroGrid}>
          <div className={s.heroCopy}>
            <p className={s.heroTag}>
              <Sparkles size={16} aria-hidden="true" />
              {t.tag}
            </p>
            <h1 id="ls-hero-title" className={s.heroTitle}>
              {t.titleTop}
              <br />
              <span className={s.heroAccent}>{t.titleAccent}</span>
            </h1>
            <p className={s.heroSub}>{t.sub}</p>
            <div className={s.heroActions}>
              <a href="#contact" className={`${s.button} ${s.coral} ${s.heroBtn}`}>
                {t.primary} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <OpenModalButton modal={{ type: "level" }} className={s.heroLinkBtn}>
                {t.secondary} <ArrowRight size={17} aria-hidden="true" />
              </OpenModalButton>
            </div>
            <dl className={s.heroFacts}>
              {t.facts.map((fact) => (
                <div key={fact.label} className={s.heroFact}>
                  <dt className={s.factValue}>{fact.value}</dt>
                  <dd className={s.factLabel}>{fact.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={s.heroVisual}>
            <div className={s.heroPhoto}>
              <Image
                src={`${IMG}/hero.jpg`}
                alt={t.photoAlt}
                fill
                preload
                sizes="(max-width: 990px) 92vw, 480px"
                className={s.heroPhotoImg}
              />
              <div className={s.heroShade} />
            </div>
            <p className={s.heroBubble}>
              <span className={s.bubbleTitle} lang="en">
                <MessageCircle size={17} aria-hidden="true" />
                {t.bubbleTitle}
              </span>
              <span className={s.bubbleText}>{t.bubbleText}</span>
            </p>
            <OpenModalButton modal={{ type: "level" }} className={s.levelCard}>
              <span className={s.levelEyebrow}>{t.levelEyebrow}</span>
              <span className={s.levelTitle}>{t.levelTitle}</span>
              <span className={s.levelBars} aria-hidden="true">
                {["A1", "A2", "B1", "B2", "C1"].map((level, i) => (
                  <span key={level} className={clsx(s.levelBar, i < 3 && s.levelBarOn)}>
                    {level}
                  </span>
                ))}
              </span>
              <span className={s.levelCta}>
                {t.levelCta} <ArrowRight size={16} aria-hidden="true" />
              </span>
            </OpenModalButton>
            {heroChips.map((chip, i) => (
              <span key={chip} className={`${s.chip} ${chipClass[i]}`} aria-hidden="true">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <nav className={s.heroPills} aria-label={t.pillsLabel}>
          {t.pills.map((pill) => (
            <a key={pill.label} href={pill.href} className={s.pill}>
              {pill.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

/* ───────── Marquee ───────── */

export function Marquee({ copy }: { copy: Copy }) {
  const items = [...copy.marquee, ...copy.marquee];
  return (
    <div className={s.marquee} aria-hidden="true">
      <div className={s.marqueeBand}>
        <div className={s.marqueeTrack}>
          {items.map((text, i) => (
            <span key={i} className={s.marqueeItem}>
              {text}
              <span className={s.marqueeStar} style={{ color: marqueeStars[i % marqueeStars.length] }}>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────── Courses ───────── */

export function Courses({ copy }: { copy: Copy }) {
  const t = copy.courses;
  return (
    <section id="courses" className={`${s.section} ${s.coursesSection} ${s.anchor}`} aria-labelledby="ls-courses-title">
      <div className={s.container}>
        <CourseCarousel
          heading={
            <div>
              <Eyebrow>{t.eyebrow}</Eyebrow>
              <h2 id="ls-courses-title" className={`${s.h2} ${s.coursesHeading}`}>
                {t.title}
                <span className={s.coursesSub}>{t.subtitle}</span>
              </h2>
            </div>
          }
        >
          {t.items.map((course) => {
            const theme = courseThemes[course.id];
            const style = {
              "--ls-card-accent": theme.accent,
              "--ls-card-accent-soft": theme.accentSoft,
              "--ls-card-glow": theme.glow,
              "--ls-card-border": theme.border,
              "--ls-card-bg": theme.bg,
            } as CSSProperties;
            return (
              <article key={course.id} className={s.card} style={style}>
                <div className={s.cardTop}>
                  <span className={s.cardCat}>{course.category}</span>
                  <span className={s.cardTag}>{course.tag}</span>
                </div>
                <OpenModalButton modal={{ type: "course", id: course.id }} className={s.cardImage} tabIndex={-1} aria-hidden="true">
                  <Image src={theme.image} alt={course.alt} fill sizes="(max-width: 760px) 86vw, 380px" className={s.cardImg} />
                  <span className={s.cardImageArrow}>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </span>
                </OpenModalButton>
                <div className={s.cardBody}>
                  <h3 className={s.cardTitle} lang="en">
                    {course.title}
                  </h3>
                  <p className={s.cardText}>{course.description}</p>
                  <div className={s.cardFooter}>
                    <p className={s.price}>
                      {t.pricePrefix && <span className={s.priceUnit}>{t.pricePrefix}</span>}
                      <span className={s.priceVal}>{theme.price}</span>
                      <span className={s.priceUnit}>{t.priceUnit}</span>
                    </p>
                    <OpenModalButton modal={{ type: "course", id: course.id }} className={s.cardBtn} aria-label={fill(t.moreAria, { title: course.title })}>
                      {t.more}
                      <ArrowRight size={17} aria-hidden="true" />
                    </OpenModalButton>
                  </div>
                </div>
              </article>
            );
          })}
        </CourseCarousel>
      </div>
    </section>
  );
}

/* ───────── Benefits ───────── */

const benefitIcons = [MessageCircle, UsersRound, BookOpen, Monitor, NotebookPen, Compass];

export function Benefits({ copy }: { copy: Copy }) {
  const t = copy.benefits;
  return (
    <section id="benefits" className={`${s.section} ${s.anchor}`} aria-labelledby="ls-benefits-title">
      <div className={s.container}>
        <div className={s.sectionIntro}>
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 id="ls-benefits-title" className={s.h2}>
              {t.title}
            </h2>
          </div>
          <p className={`${s.sectionDescription} ${s.introText}`}>{t.text}</p>
        </div>
        <div className={s.benefitsGrid}>
          {t.items.map((item, i) => {
            const Icon = benefitIcons[i % benefitIcons.length];
            const c = benefitColors[i % benefitColors.length];
            const style = { "--ls-b-color": c.color, "--ls-b-bg": c.bg, "--ls-b-border": c.border, "--ls-b-glow": c.glow } as CSSProperties;
            return (
              <article key={item.title} className={s.benefit} style={style}>
                <span className={s.benefitIcon}>
                  <Icon size={26} strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className={s.benefitTitle}>{item.title}</h3>
                <p className={s.benefitText}>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── Study abroad ───────── */

export function Abroad({ copy }: { copy: Copy }) {
  const t = copy.abroad;
  return (
    <section id="abroad" className={`${s.section} ${s.abroadSection} ${s.anchor}`} aria-labelledby="ls-abroad-title">
      <div className={`${s.container} ${s.abroadGrid}`}>
        <div className={s.abroadCopy}>
          <Eyebrow className={s.lightEyebrow}>{t.eyebrow}</Eyebrow>
          <h2 id="ls-abroad-title" className={`${s.h2} ${s.abroadTitle}`}>
            {t.titleTop}
            <br />
            <span className={s.abroadTitleAccent}>{t.titleAccent}</span>
          </h2>
          <p className={s.abroadText}>{t.text}</p>
          <OpenModalButton modal={{ type: "abroad" }} className={`${s.button} ${s.coral} ${s.abroadBtn}`}>
            {t.cta} <ArrowUpRight size={18} aria-hidden="true" />
          </OpenModalButton>
          <ul className={s.abroadServices}>
            {t.services.map((service) => (
              <li key={service} className={s.abroadService}>
                <Check size={15} aria-hidden="true" />
                {service}
              </li>
            ))}
          </ul>
        </div>
        <DestinationSlider />
      </div>
    </section>
  );
}

/* ───────── Speaking club ───────── */

export function Speaking({ copy }: { copy: Copy }) {
  const t = copy.speaking;
  return (
    <section id="speaking" className={`${s.section} ${s.anchor}`} aria-labelledby="ls-speaking-title">
      <div className={`${s.container} ${s.speakingGrid}`}>
        <div className={s.speakingPhoto}>
          <Image src={`${IMG}/speaking.jpg`} alt={t.photoAlt} fill sizes="(max-width: 900px) 92vw, 660px" className={s.speakingImg} />
          <p className={s.speakingCaption} lang="en">
            <MessageCircle size={19} aria-hidden="true" />
            {t.caption}
          </p>
        </div>
        <div className={s.speakingCopy}>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="ls-speaking-title" className={s.h2}>
            {t.title}
          </h2>
          <p className={s.speakingLead}>
            {t.leadTop}
            <br />
            {t.leadBottom}
          </p>
          <p className={`${s.sectionDescription} ${s.speakingText}`}>{t.text}</p>
          <OpenModalButton modal={{ type: "speaking" }} className={`${s.textLink} ${s.speakingLink}`}>
            {t.more} <ArrowUpRight size={19} aria-hidden="true" />
          </OpenModalButton>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */

export function Faq({ copy }: { copy: Copy }) {
  const t = copy.faq;
  return (
    <section id="faq" className={`${s.section} ${s.faqSection} ${s.anchor}`} aria-labelledby="ls-faq-title">
      <div className={`${s.container} ${s.faqContainer}`}>
        <div className={s.faqHeader}>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="ls-faq-title" className={s.h2}>
            {t.title}
          </h2>
          <p className={s.sectionDescription}>{t.text}</p>
        </div>
        <FaqList />
        <p className={s.faqContact}>
          {t.more}
          <a href="#contact" className={s.textLink}>
            {t.moreLink} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}

/* ───────── Contact / trial sign-up ───────── */

export function Contact({ copy }: { copy: Copy }) {
  const t = copy.contact;
  return (
    <section id="contact" className={`${s.section} ${s.contactSection} ${s.anchor}`} aria-labelledby="ls-contact-title">
      <div className={`${s.container} ${s.contactGrid}`}>
        <div className={s.contactCopy}>
          <Eyebrow className={s.lightEyebrow}>{t.eyebrow}</Eyebrow>
          <h2 id="ls-contact-title" className={`${s.h2} ${s.contactTitle}`}>
            {t.titleLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
            <span className={s.contactAccent}>{t.titleAccent}</span>
          </h2>
          <p className={s.contactText}>{t.text}</p>
          <ul className={s.contactPoints}>
            {t.points.map((point) => (
              <li key={point} className={s.contactPoint}>
                <Check size={16} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className={s.formWrap}>
          <SignupForm />
        </div>
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */

const contactIcons = [Phone, Mail, MapPin];

export function Footer({ copy, labels, requestHref }: { copy: Copy; labels: DemoProps["labels"]; requestHref: string }) {
  const t = copy.footer;
  return (
    <footer className={s.footer}>
      <div className={s.container}>
        <div className={s.footerGrid}>
          <div className={s.footerBrand}>
            <a href="#ls-top" aria-label={copy.brand.home} className={s.logo}>
              <Wordmark name={copy.brand.name} badge={labels.badge} />
            </a>
            <p className={s.footerTagline}>
              {t.tagline[0]}
              <br />
              {t.tagline[1]}
            </p>
          </div>
          <nav className={s.footerNav} aria-label={t.navTitle}>
            <h3 className={s.footerTitle}>{t.navTitle}</h3>
            {copy.nav.items.map((item) => (
              <a key={item.href} href={item.href} className={s.footerLink}>
                {item.label}
              </a>
            ))}
          </nav>
          <div>
            <h3 className={s.footerTitle}>
              {t.contactTitle} <span className={s.badge}>{labels.badge}</span>
            </h3>
            {t.contact.map((row, i) => {
              const Icon = contactIcons[i % contactIcons.length];
              return (
                <p key={row.label} className={s.footerContactRow}>
                  <Icon size={16} aria-hidden="true" />
                  <span>
                    {row.label}
                    <span className={s.placeholder}>{row.value}</span>
                  </span>
                </p>
              );
            })}
          </div>
          <div className={s.footerInvitation}>
            <p className={s.footerInviteText}>
              {t.invitation[0]}
              <br />
              {t.invitation[1]}
            </p>
            <a href="#contact" className={`${s.textLink} ${s.footerInviteLink}`}>
              {t.invitationLink} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={s.disclaimer}>
          <p className={s.disclaimerText}>
            <Info size={17} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <span className={s.badge}>{labels.badge}</span> {labels.disclaimer}
            </span>
          </p>
          <Link href={requestHref} className={s.disclaimerLink}>
            {labels.request} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className={s.footerBottom}>
          <p>{t.copyright}</p>
          <div className={s.footerBottomLinks}>
            <OpenModalButton modal={{ type: "info", kind: "privacy" }} className={s.footerTextBtn}>
              {t.privacy}
            </OpenModalButton>
            <OpenModalButton modal={{ type: "info", kind: "terms" }} className={s.footerTextBtn}>
              {t.terms}
            </OpenModalButton>
          </div>
          <a href="#ls-top" className={s.toTop} aria-label={t.toTop}>
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
