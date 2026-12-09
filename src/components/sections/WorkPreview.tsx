import { ArrowRight, Code2, Network, Workflow } from 'lucide-react'
import { useLang } from '../../context/LangContext'

export function WorkPreview() {
  const { t, lang } = useLang()
  const fr = lang === 'fr'
  const ids = ['promptspec', 'bell', 'ia-automation-catalog']
  const icons = [Network, Code2, Workflow]
  return (
    <section className="pattern-preview" aria-labelledby="pattern-preview-title">
      <div className="container">
        <div className="pattern-preview-heading">
          <div><p className="pattern-eyebrow">{fr ? 'PROJETS · RECHERCHE · INDUSTRIE' : 'PROJECTS · RESEARCH · INDUSTRY'}</p><h2 id="pattern-preview-title">{fr ? 'Réalisations sélectionnées' : 'Featured work'}</h2></div>
          <a href="#work">{t.ui.viewAllWork} <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="pattern-preview-grid">
          {ids.map((id, i) => {
            const item = t.work.items.find(entry => entry.id === id)
            if (!item) return null
            const Icon = icons[i]
            return (
              <article className="pattern-preview-card" key={id}>
                <div className={'pattern-card-art pattern-card-art--' + i} aria-hidden="true"><Icon size={58} strokeWidth={1.1} /></div>
                <div className="pattern-card-body">
                  <span className="meta-label">{item.type}</span>
                  <h3>{item.title}</h3>
                  <p>{item.sub}</p>
                  <div className="pattern-card-tags">{item.tags.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a href={'#work-' + id}>{fr ? 'Voir le projet' : 'Explore project'} <ArrowRight size={14} aria-hidden="true" /></a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
