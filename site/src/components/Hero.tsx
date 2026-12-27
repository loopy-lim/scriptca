import { useImagePreset } from '../demo/image-preset';
import { ArrowRight, CirclePlay, MousePointerClick, Terminal } from 'lucide-react';
import spec from '../demo/image-presets.json';
import { useI18n } from '../i18n';
import { UNIKIT_URL } from '../site';
import './family.css';
import './playground.css';

function BuildArt() {
  const { t } = useI18n();
  const { index, setIndex, preset } = useImagePreset();
  const names = t.demo.tabs.image.presets;
  return (
    <button
      type="button"
      className="family-art play-art"
      onClick={() => setIndex((index + 1) % spec.presets.length)}
      aria-label={`${t.hero.nextImage}: ${names[preset.id as keyof typeof names]}`}
    >
      <svg
        viewBox="0 0 700 530"
        fill="none"
        stroke="#14192c"
        strokeWidth="2.6"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hatch"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(32)"
          >
            <rect width="4" height="4" fill="#c8d6ff" stroke="none" />
            <path d="M0 0v4" strokeWidth="1.5" />
          </pattern>
          <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r=".9" fill="#3354aa" stroke="none" />
          </pattern>
          <filter id="blue-print" colorInterpolationFilters="sRGB">
            <feColorMatrix values=".72 .36 0 0 .04  .5 .52 0 0 .14  .15 .32 .45 0 .45  0 0 0 1 0" />
          </filter>
          <g id="result">
            <rect x="-10" y="-7" width="285" height="201" rx="15" fill="url(#hatch)" />
            <rect width="285" height="201" rx="15" fill="white" />
            <circle cx="20" cy="21" r="4" fill="#3056f5" />
            <circle cx="36" cy="21" r="4" />
            <circle cx="52" cy="21" r="4" />
            <image
              href={`${import.meta.env.BASE_URL}image-demo/${preset.id}.png`}
              filter="url(#blue-print)"
              x="12"
              y="42"
              width="261"
              height="147"
            />
            <rect x="12" y="42" width="261" height="147" />
          </g>
        </defs>
        <path
          className="route"
          stroke="#345cff"
          strokeDasharray="5 7"
          d="M124 191 36 230q-21 9 0 19l416 218q30 15 67-3l146-70q22-11 0-21L367 229 181 325"
        />
        <path
          fill="url(#dots)"
          stroke="none"
          d="m33 345 250-116 90 62-231 100zm249 71 295-129 69 45-282 134z"
        />
        <path d="m226 158 50 26q10 5 20 0l130-62m-130 62v102l70 38" stroke="#3056f5" strokeWidth="5" />
        <circle cx="296" cy="186" r="9" fill="white" stroke="#3056f5" strokeWidth="5" />
        <g fontFamily="monospace" fontWeight="bold" fontSize="21" textAnchor="middle">
          <g transform="translate(79 100) skewY(19)">
            <path fill="url(#hatch)" d="m0 0 14-9h114l38 38v163l-14 9H0Z" />
            <path fill="#3056f5" d="M0 0h114l38 38v163H0Z" />
            <path fill="#c8d6ff" d="M114 0v38h38Z" />
            <text x="74" y="99" fill="white" stroke="none" fontSize="43">
              .ts
            </text>
            <path d="M28 129h97m-97 18h61m-61 18h80" strokeWidth="6" strokeLinecap="round" stroke="white" />
          </g>
          <g transform="translate(354 127) skewY(-18)">
            <use href="#result" />
            <text x="148" y="29" fill="#14192c" stroke="none">
              WASM
            </text>
          </g>
          <g transform="translate(236 303) skewY(-18)">
            <use href="#result" />
            <text x="148" y="29" fill="#14192c" stroke="none">
              Native
            </text>
          </g>
        </g>
        <g className="pointer" transform="translate(472 354) rotate(-12)">
          <path fill="white" strokeWidth="3.5" d="M0 0 52 37 31 39l13 25-13 6-13-27L4 58Z" />
        </g>
        <path
          fill="#3056f5"
          stroke="none"
          d="m259 57 5 15 14 5-14 5-5 15-5-15-14-5 14-5zm330 242 5 15 14 5-14 5-5 15-5-15-14-5 14-5z"
        />
      </svg>
      <span className="art-hint" aria-hidden><MousePointerClick />{t.hero.nextImage}</span>
    </button>
  );
}

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="top" className="family-hero">
      <div className="family-copy">
        <a href={UNIKIT_URL} className="family-source font-mono">
          <Terminal size={18} aria-hidden /> UniKit <span>TypeScript · WASM · Native</span>
        </a>
        <h1>
          {t.hero.title1}
          <em>{t.hero.title2}</em>
        </h1>
        <p>{t.hero.sub}</p>
        <div className="family-actions">
          <a href="#usage">
            {t.nav.usage} <ArrowRight size={18} aria-hidden />
          </a>
          <a href="#demo">
            <CirclePlay size={18} aria-hidden />
            {t.hero.pixels}
          </a>
        </div>
      </div>
      <BuildArt />
    </section>
  );
}
