import { ArrowRight, BookOpen, Briefcase, Code2, FlaskConical, GraduationCap, Network } from 'lucide-react'
import { useLang } from '../../context/LangContext'
import { Button } from '../ui/Button'

export function Hero() {
  const { t, lang } = useLang()
  const fr = lang === 'fr'
  const nodes = [
    { label: fr ? 'Recherche' : 'Research', detail: 'Prompt patterns · DSL', href: '#research', Icon: FlaskConical, kind: 'research' },
    { label: fr ? 'Développement' : 'Engineering', detail: 'Web · AI systems', href: '#work', Icon: Code2, kind: 'engineering' },
    { label: fr ? 'Enseignement' : 'Teaching', detail: 'IFT1005 · UdeM', href: '#experience', Icon: GraduationCap, kind: 'teaching' },
    { label: fr ? 'Expérience' : 'Experience', detail: 'Bell · iA · UdeM', href: '#experience', Icon: Briefcase, kind: 'experience' },
  ]
  return (
    <section id="home" className="pattern-hero">
      <div className="container">
        <div className="pattern-hero-grid">
          <div className="pattern-intro">
            <p className="pattern-eyebrow"><Network size={17} aria-hidden="true" /> PATTERN LAB <span> / </span> {fr ? 'MONTRÉAL, QC' : 'MONTRÉAL, QC'}</p>
            <h1>{t.hero.name}<span>.</span></h1>
            <p className="pattern-role">{fr ? 'Développeuse logicielle · Chercheuse à la maîtrise' : 'Software developer · MSc researcher'}</p>
            <p className="pattern-lead">{fr ? "Je conçois des logiciels et des systèmes d’IA en reliant recherche, ingénierie et besoins réels." : 'I build software and AI systems by connecting research, engineering and real-world needs.'}</p>
            <p className="pattern-bio">{fr ? "De la modélisation des prompts et des langages spécifiques aux applications web et à l’automatisation." : 'From modeling prompt patterns and domain-specific languages to building web applications and automating workflows.'}</p>
            <div className="pattern-actions">
              <Button href="#work" haptic>{t.hero.cta_work} <ArrowRight size={16} aria-hidden="true" /></Button>
              <Button href={t.contact.resumeFile} variant="outline" haptic>{t.hero.cta_cv}</Button>
            </div>
            <p className="pattern-affiliation"><BookOpen size={15} aria-hidden="true" /> {t.meta.uni}</p>
          </div>
          <div className="pattern-visual">
            <div className="pattern-graph" aria-label={fr ? 'Explorer mes domaines de travail' : 'Explore my areas of work'}>
              <svg className="pattern-edges" viewBox="0 0 540 320" preserveAspectRatio="none" aria-hidden="true">
                <ellipse cx="270" cy="160" rx="230" ry="126" fill="none" stroke="currentColor" strokeDasharray="2 8" opacity=".24" />
                <path d="M270 160 C215 160 215 70 115 70 M270 160 C325 160 325 70 425 70 M270 160 C215 160 215 250 115 250 M270 160 C325 160 325 250 425 250" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="270" cy="160" r="66" fill="none" stroke="currentColor" strokeDasharray="2 7" opacity=".45" />
              </svg>
              <div className="pattern-center"><Network size={32} strokeWidth={1.5} aria-hidden="true" /><span>Pattern Lab</span></div>
              {nodes.map(({ label, detail, href, Icon, kind }) => (
                <a key={kind} className={'pattern-node pattern-node--' + kind} href={href}>
                  <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                  <span><strong>{label}</strong><small>{detail}</small></span>
                </a>
              ))}
            </div>
            <p className="pattern-graph-caption">{fr ? 'Des domaines distincts, des idées connectées.' : 'Distinct disciplines. Connected ideas.'}</p>
          </div>
        </div>
        <div className="pattern-focus">
          {[
            { Icon: Network, name: fr ? 'Ingénierie dirigée par les modèles' : 'Model-driven engineering', detail: 'Taxonomies · Graphs · DSLs' },
            { Icon: Code2, name: fr ? 'Développement logiciel' : 'Software development', detail: 'TypeScript · Python · Vue' },
            { Icon: FlaskConical, name: fr ? 'IA appliquée' : 'Applied AI', detail: 'LLMs · RAG · Agents' },
            { Icon: GraduationCap, name: fr ? 'Enseignement' : 'Teaching', detail: 'Web development · IFT1005' },
          ].map(({ Icon, name, detail }) => (
            <div className="pattern-focus-item" key={name}><Icon size={25} strokeWidth={1.5} aria-hidden="true" /><div><strong>{name}</strong><small>{detail}</small></div></div>
          ))}
        </div>
      </div>
    </section>
  )
}
