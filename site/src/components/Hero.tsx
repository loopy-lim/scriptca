import { ArrowRight, ArrowUpRight, Terminal } from 'lucide-react';
import { useI18n } from '../i18n';
import { GITHUB_URL } from '../site';
import { PathArt } from './PathArt';
import { prismMotion } from './prism-motion';
import './prism.css';

export function Hero() {
  const { t } = useI18n();
  const { hero } = t;
  const paths = [
    ['#benchmarks', t.nav.bench, hero.measure],
    ['#demo', hero.pixels, hero.compare],
    ['#hosts', t.nav.hosts, hero.connect],
  ];

  return (
    <section id="top" className="prism-intro">
      <div className="prism-stage">
        <div>
          <div className="prism-links">
            <a href={GITHUB_URL} className="font-mono">
              <Terminal size={17} aria-hidden />
              scriptca <ArrowUpRight size={14} aria-hidden />
            </a>
            <a href="https://unikit.ll3.kr/">UniKit Starter ↗</a>
          </div>
          <h1>
            {hero.title1}
            <br />
            {hero.title2}
          </h1>
          <p>{hero.sub}</p>
          <div className="prism-actions">
            <a href="#usage">
              {t.nav.usage} <ArrowRight size={18} aria-hidden />
            </a>
            <a href="#demo">{hero.ctaSecondary}</a>
          </div>
        </div>
        <a className="prism-stack" href="#benchmarks" aria-label={hero.ctaPrimary} {...prismMotion}>
          <span className="prism-object">
            <img src="/prism/prism-base.webp" width={1200} height={1050} alt="" />
            <img src="/prism/prism-core.webp" width={1200} height={1050} alt="" />
            <img src="/prism/prism-core.webp" width={1200} height={1050} alt="" />
            <img src="/prism/symbol.webp" width={300} height={300} alt="" />
          </span>
        </a>
      </div>
      <nav className="prism-paths" aria-label={hero.eyebrow}>
        {paths.map(([href, title, text], index) => (
          <a href={href} key={href}>
            <strong>
              {title}
              <ArrowUpRight size={16} aria-hidden />
            </strong>
            <span>{text}</span>
            <PathArt index={index} />
          </a>
        ))}
      </nav>
    </section>
  );
}
