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
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { DemoProps } from "../types";
import type { Copy } from "./content";
import { fill } from "./content";
import { CourseCarousel } from "./course-carousel";
import { clubImage, courseThemes, studentImages } from "./data";
import { OpenModalButton } from "./demo-context";
import { DestinationSlider } from "./destination-slider";
import { FaqList } from "./faq-list";
import { HeroGlobe } from "./hero-globe";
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

const delay = (i: number) => ({ "--ls-i": i }) as CSSProperties;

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

/* ───────── Hero: copy + 3D globe ───────── */

export function Hero({ copy }: { copy: Copy }) {
  const t = copy.hero;
  return (
    <section id="ls-hero" className={s.hero} aria-labelledby="ls-hero-title">
      <div className={s.heroBackdrop} aria-hidden="true">
        <span className={s.heroAura1} />
        <span className={s.heroAura2} />
        <span className={s.heroLines} />
      </div>

      <div className={`${s.container} ${s.heroLayout}`}>
        <div className={s.heroCopy}>
          <p className={`${s.heroTag} ${s.enter}`} style={delay(0)}>
            <span className={s.heroTagDot} aria-hidden="true" />
            {t.tag}
          </p>
          <h1 id="ls-hero-title" className={s.heroTitle}>
            <span className={s.heroLine}>
              <span className={s.heroLineInner} style={delay(1)}>
                {t.titleTop}
              </span>
            </span>
            <span className={s.heroLine}>
              <span className={`${s.heroLineInner} ${s.heroAccent}`} style={delay(2)}>
                {t.titleAccent}
              </span>
            </span>
          </h1>
          <p className={`${s.heroSub} ${s.enter}`} style={delay(3)}>
            {t.sub}
          </p>
          <div className={`${s.heroActions} ${s.enter}`} style={delay(4)}>
            <a href="#contact" className={`${s.button} ${s.coral} ${s.heroBtn}`}>
              {t.primary}
              <span className={s.buttonIcon}>
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </a>
            <OpenModalButton modal={{ type: "level" }} className={s.heroLinkBtn}>
              {t.secondary} <ArrowRight size={17} aria-hidden="true" />
            </OpenModalButton>
          </div>
          <dl className={`${s.heroFacts} ${s.enter}`} style={delay(5)}>
            {t.facts.map((fact) => (
              <div key={fact.label} className={s.heroFact}>
                <dt className={s.factValue}>{fact.value}</dt>
                <dd className={s.factLabel}>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroGlobe>
          <div className={s.heroBubble}>
            <span className={s.bubbleAvatars} aria-hidden="true">
              {studentImages.map((src) => (
                <Image key={src} src={src} alt="" width={44} height={44} sizes="44px" className={s.bubbleAvatar} />
              ))}
            </span>
            <span>
              <span className={s.bubbleTitle} lang="en">
                {t.bubbleTitle}
              </span>
              <span className={s.bubbleText}>{t.bubbleText}</span>
            </span>
          </div>
          <OpenModalButton modal={{ type: "level" }} className={s.levelCard}>
            <span className={s.levelEyebrow}>{t.levelEyebrow}</span>
            <span className={s.levelTitle}>{t.levelTitle}</span>
            <span className={s.levelBars} aria-hidden="true">
              {["A1", "A2", "B1", "B2", "C1"].map((level, i) => (
                <span key={level} className={clsx(s.levelBar, i < 3 && s.levelBarOn)} style={delay(i)}>
                  {level}
                </span>
              ))}
            </span>
            <span className={s.levelCta}>
              {t.levelCta} <ArrowRight size={16} aria-hidden="true" />
            </span>
          </OpenModalButton>
        </HeroGlobe>
      </div>

      <div className={s.container}>
        <nav className={`${s.heroPills} ${s.enter}`} style={delay(6)} aria-label={t.pillsLabel}>
          {t.pills.map((pill) => (
            <a key={pill.label} href={pill.href} className={s.pill}>
              {pill.label}
              <ArrowUpRight size={14} aria-hidden="true" />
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
      <div className={s.marqueeTrack}>
        {items.map((text, i) => (
          <span key={i} className={clsx(s.marqueeItem, i % 2 === 1 && s.marqueeItemAlt)}>
            {text}
            <span className={s.marqueeStar}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────── Courses (3D coverflow) ───────── */

export function Courses({ copy }: { copy: Copy }) {
  const t = copy.courses;
  return (
    <section id="courses" className={`${s.section} ${s.coursesSection} ${s.anchor}`} aria-labelledby="ls-courses-title">
      <div className={s.container}>
        <CourseCarousel
          titles={t.items.map((course) => course.title)}
          heading={
            <div>
              <Eyebrow>{t.eyebrow}</Eyebrow>
              <h2 id="ls-courses-title" className={`${s.h2} ${s.coursesHeading}`}>
                {t.title} <em className={s.coursesSub}>{t.subtitle}</em>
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
                <div className={s.cardImage}>
                  <Image src={theme.image} alt={course.alt} fill sizes="(max-width: 760px) 80vw, 400px" className={s.cardImg} />
                  <span className={s.cardShade} aria-hidden="true" />
                  <div className={s.cardTop}>
                    <span className={s.cardCat}>{course.category}</span>
                    <span className={s.cardTag}>{course.tag}</span>
                  </div>
                </div>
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
                      <ArrowUpRight size={17} aria-hidden="true" />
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
    <section id="benefits" className={`${s.section} ${s.benefitsSection} ${s.anchor}`} aria-labelledby="ls-benefits-title">
      <div className={`${s.container} ${s.benefitsLayout}`}>
        <div className={s.sectionIntro}>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="ls-benefits-title" className={s.h2}>
            {t.title}
          </h2>
          <p className={`${s.sectionDescription} ${s.introText}`}>{t.text}</p>
        </div>
        <div className={s.benefitsGrid}>
          {t.items.map((item, i) => {
            const Icon = benefitIcons[i % benefitIcons.length];
            return (
              <article key={item.title} className={`${s.benefit} ${s.reveal}`} style={delay(i)}>
                <div className={s.benefitHead}>
                  <span className={s.benefitIcon}>
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className={s.benefitNum} aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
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
      <span className={s.abroadAura} aria-hidden="true" />
      <div className={`${s.container} ${s.abroadGrid}`}>
        <div className={s.abroadCopy}>
          <Eyebrow className={s.lightEyebrow}>{t.eyebrow}</Eyebrow>
          <h2 id="ls-abroad-title" className={`${s.h2} ${s.abroadTitle}`}>
            {t.titleTop} <em className={s.abroadTitleAccent}>{t.titleAccent}</em>
          </h2>
          <p className={s.abroadText}>{t.text}</p>
          <ul className={s.abroadServices}>
            {t.services.map((service) => (
              <li key={service} className={s.abroadService}>
                <Check size={15} aria-hidden="true" />
                {service}
              </li>
            ))}
          </ul>
          <OpenModalButton modal={{ type: "abroad" }} className={`${s.button} ${s.coral} ${s.abroadBtn}`}>
            {t.cta}
            <span className={s.buttonIcon}>
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </OpenModalButton>
        </div>
        <DestinationSlider />
      </div>
    </section>
  );
}

/* ───────── Speaking club ───────── */

export function Speaking({ copy }: { copy: Copy }) {
  const t = copy.speaking;
  const ring = `${t.title} · ${t.title} · `;
  return (
    <section id="speaking" className={`${s.section} ${s.anchor}`} aria-labelledby="ls-speaking-title">
      <div className={`${s.container} ${s.speakingGrid}`}>
        <div className={s.speakingPhoto}>
          <Image src={clubImage} alt={t.photoAlt} fill sizes="(max-width: 900px) 92vw, 640px" className={s.speakingImg} />
          <p className={s.speakingCaption} lang="en">
            <MessageCircle size={18} aria-hidden="true" />
            {t.caption}
          </p>
          <svg className={s.speakingBadge} viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="ls-badge-circle" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
            </defs>
            <circle cx="60" cy="60" r="58" className={s.speakingBadgeBg} />
            <text className={s.speakingBadgeText}>
              <textPath href="#ls-badge-circle">{ring.toUpperCase()}</textPath>
            </text>
            <path d="M48 52h24a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H60l-7 6v-6h-5a4 4 0 0 1-4-4V56a4 4 0 0 1 4-4z" className={s.speakingBadgeIcon} />
          </svg>
        </div>
        <div className={s.speakingCopy}>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="ls-speaking-title" className={s.h2}>
            {t.title}
          </h2>
          <p className={s.speakingLead}>
            {t.leadTop} <em>{t.leadBottom}</em>
          </p>
          <p className={`${s.sectionDescription} ${s.speakingText}`}>{t.text}</p>
          <OpenModalButton modal={{ type: "speaking" }} className={`${s.textLink} ${s.speakingLink}`}>
            {t.more} <ArrowUpRight size={18} aria-hidden="true" />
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
          <p className={s.faqContact}>
            {t.more}
            <a href="#contact" className={s.textLink}>
              {t.moreLink} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </p>
        </div>
        <FaqList />
      </div>
    </section>
  );
}

/* ───────── Contact / trial sign-up ───────── */

export function Contact({ copy }: { copy: Copy }) {
  const t = copy.contact;
  return (
    <section id="contact" className={`${s.section} ${s.contactSection} ${s.anchor}`} aria-labelledby="ls-contact-title">
      <div className={s.container}>
        <div className={s.contactPanel}>
          <span className={s.contactAura} aria-hidden="true" />
          <div className={s.contactGrid}>
            <div className={s.contactCopy}>
              <Eyebrow className={s.lightEyebrow}>{t.eyebrow}</Eyebrow>
              <h2 id="ls-contact-title" className={`${s.h2} ${s.contactTitle}`}>
                {t.titleLines.join(" ")} <em className={s.contactAccent}>{t.titleAccent}</em>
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
              {t.tagline[0]} <em>{t.tagline[1]}</em>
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
              {t.invitation[0]} <em>{t.invitation[1]}</em>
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
      <p className={s.footerWord} aria-hidden="true">
        {copy.brand.name}
      </p>
    </footer>
  );
}
