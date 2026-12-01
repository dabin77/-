import { SectionTitle } from '../components/SectionTitle'
import { experiences } from '../data/portfolio'

export function ExperienceSection() {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-title">
      <div className="experience__heading">
        <SectionTitle id="experience-title" tone="light">
          이력서
        </SectionTitle>
        <ul className="experience__profile">
          <li>성균관대학교 컬처앤테크놀로지융합전공</li>
          <li>미디어커뮤니케이션학과 복수전공</li>
          <li>중국어 원어민 / 한국어 TOPIK 6급</li>
        </ul>
      </div>

      <div className="experience__list">
        {experiences.map((experience) => (
          <article className="experience-row" key={experience.title}>
            <header>
              <h3>{experience.title}</h3>
              <p className="experience-row__context">{experience.context}</p>
            </header>
            <div>
              <ul className="experience-row__highlights">
                {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              {experience.link && (
                <a href={experience.link.href} className="experience-row__link" target="_blank" rel="noreferrer">
                  {experience.link.label}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
