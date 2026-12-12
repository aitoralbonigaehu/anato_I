import Link from 'next/link';
import type { ReactNode } from 'react';
import { weeks } from '@/content/registry-lite';
import { BrandMark } from './icons';
import atlasStyles from './structure-atlas.module.css';
import { SimLink, StudyMenu } from './NavMenu';
import { SearchKey } from './CommandBar';
import { ThemeKey, ThemeSwitch } from './ThemeKey';
import { BarScroll } from './BarScroll';
import { NewsLink } from './NewsLink';
import { ProgressKey } from '@/components/progress/ProgressKey';
import { WelcomeLink } from '@/components/onboarding/Welcome';
import { LAST_TOPIC_NO } from '@/content/topic-no';

/** A week whose only scenes are placeholders is still being prepared. */
export const isWip = (w: (typeof weeks)[number]) => w.stages.every((s) => s.views.every((v) => v.description === 'Prestatzen'));
/** Shown as "prestatzen": not built yet, or built in part (its finished stages stay openable). */
export const inPrep = (w: (typeof weeks)[number]) => isWip(w) || !!w.inPreparation;
export const firstReady = weeks.find((w) => !isWip(w)) ?? weeks[0];

export function Wordmark({ size = 22 }: { size?: number }) {
  return (
    <span className="wordmark">
      <BrandMark size={size} />
      <span>
        Enbrio<b>Atlas</b>
      </span>
    </span>
  );
}

type Section = 'kronologia' | 'ikasgela' | 'apunteak' | 'azkar' | 'fitxak' | 'belortzioak' | 'irudiak' | 'eskema' | 'lehentasunak' | 'nireirudiak' | 'eratorriak' | 'egiturak' | 'berriak' | 'aurrerapena' | 'analisia';

/** The site bar; `current` marks the page you are on (aria-current), so the bar also says where you are. */
export function LandNav({ current, help, examTopic }: { current?: Section; help?: ReactNode; examTopic?:number }) {
  const here = (s: Section) => (s === current ? ('page' as const) : undefined);
  return (
    <header className={`land-nav ${atlasStyles.nav}`}>
      <BarScroll />
      <Link href="/" aria-label="EnbrioAtlas — hasiera">
        <Wordmark />
      </Link>
      <nav>
        <Link href="/kronologia" aria-current={here('kronologia')} data-tour="kronologia">Kronologia</Link>
        <Link href="/#gaiak">Gaiak</Link>
        {/* The study pages (classrooms, derivatives, arrow quizzes, images and, under them, the structures'
            atlas, the plate cards) and Kimu: one menu, so the bar keeps three entries and the simulator. */}
        <StudyMenu current={current} examTopic={examTopic} />
        <NewsLink current={current === 'berriak'} />
        <span className="nav-sep" aria-hidden />
        <SearchKey />
        <ThemeKey />
        {help}
        <ProgressKey current={current === 'aurrerapena'} />
        <SimLink fallback={`/astea/${firstReady.week}`} className="btn btn-light small" data-tour="simulagailua">
          Ireki simulagailua
        </SimLink>
      </nav>
    </header>
  );
}

export function LandFoot({ children }: { children?: ReactNode }) {
  return (
    <footer className="land-foot site-foot">
      <div className="foot-top">
        <div className="foot-brand">
          <Wordmark size={20} />
          <p>Giza enbriologia ikasteko simulagailu bisual eta interaktiboa, euskaraz: ernalkuntzatik gorputzaren sistemak eratu arte.</p>
          <ThemeSwitch />
        </div>
        <nav className="foot-col" aria-label="Ikasi">
          <p>Ikasi</p>
          <SimLink fallback={`/astea/${firstReady.week}`}>Simulagailua</SimLink>
          <Link href="/ikasgela">Ikasgelak</Link>
          <Link href="/kronologia">Kronologia</Link>
          <Link href="/eratorriak">Eratorriak</Link>
          <Link href="/azterketa">Azterketa</Link>
          <Link href="/berriak">Berriak</Link>
          <Link href="/aurrerapena">Aurrerapena</Link>
          <WelcomeLink />
          <WelcomeLink screen="film">EnbrioAtlas V2 · Sarrera</WelcomeLink>
        </nav>
        <nav className="foot-col" aria-label="Praktikatu">
          <p>Praktikatu</p>
          <Link href="/irudiak/azkar">Saio azkarra</Link>
          <Link href="/belortzioak">Belortzioak</Link>
          <Link href="/irudiak">Irudiak</Link>
          <Link href="/irudiak/lehentasunak">Irudiak lehentasunez</Link>
          <Link href="/irudiak/aurrerapena">Nire irudiak</Link>
          <Link href="/irudiak/gaia/15">Irudi-eskema</Link>
          <Link href="/fitxak">Fitxak</Link>
          <Link href="/egiturak">Egituren atlasa</Link>
        </nav>
        <div className="foot-col foot-keys">
          <p>Laster-teklak</p>
          <span>
            <kbd>Ctrl</kbd>
            <kbd>K</kbd> bilatu edonondik
          </span>
          <span>
            <kbd>Zuriunea</kbd> erreproduzitu / pausatu
          </span>
          <span>
            <kbd>←</kbd>
            <kbd>→</kbd> urratsak · <kbd>L</kbd> izenak
          </span>
          <span>
            <kbd>K</kbd> galdetu Kimuri
          </span>
        </div>
      </div>
      <div className="foot-base">
        <p>
          Iturria: Giza Anatomia I ikasgaiko apunteak (1.–{LAST_TOPIC_NO}. gaiak) eta haietako irudiak (Langman). Simulagailu honek ez du ordezkatzen irakaslearen irizpidea.
        </p>
        {children}
      </div>
    </footer>
  );
}
