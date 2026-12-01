import {
  SiJavascript, SiTypescript, SiPython, SiPostgresql, SiReact, SiNextdotjs, SiTailwindcss, SiHtml5, SiCss3,
  SiNodedotjs, SiExpress, SiAwslambda, SiSupabase, SiMongodb, SiLangchain, SiAmazonwebservices,
  SiGit, SiGithub, SiDocker, SiLinux, SiVercel, SiOpenapiinitiative,
} from 'react-icons/si';
import SectionHead from './SectionHead';
import { SKILLS_CATEGORIZED } from '../data/portfolioData';
import './TechStack.css';

const ICONS = {
  JavaScript: SiJavascript, TypeScript: SiTypescript, Python: SiPython, SQL: SiPostgresql,
  'React.js': SiReact, 'Next.js': SiNextdotjs, 'Tailwind CSS': SiTailwindcss, HTML5: SiHtml5, CSS3: SiCss3,
  'Node.js': SiNodedotjs, 'Express.js': SiExpress, 'REST APIs': SiOpenapiinitiative, 'AWS Lambda': SiAwslambda,
  'PostgreSQL (Supabase)': SiSupabase, MongoDB: SiMongodb,
  LangChain: SiLangchain, 'Amazon Bedrock AgentCore': SiAmazonwebservices,
  Git: SiGit, GitHub: SiGithub, Docker: SiDocker, Linux: SiLinux, Vercel: SiVercel,
};
const MONO = { LangGraph: 'LG', LangSmith: 'LS', RAG: 'RAG', ChromaDB: 'Ch' };
const SHORT = { 'PostgreSQL (Supabase)': 'Postgres · Supabase', 'Amazon Bedrock AgentCore': 'Bedrock AgentCore' };

export default function TechStack() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead
          id="skills"
          label="Skills"
          title="Tools I use."
          italic="And can explain."
          intro="Only what I have used in real projects or at work. Ask me about any of them."
        />
        <dl className="stack">
          {SKILLS_CATEGORIZED.map(({ cat, items }) => (
            <div key={cat} className="stack-row">
              <dt className="meta">{cat}</dt>
              <dd>
                <ul className="tiles">
                  {items.map((item) => {
                    const Icon = ICONS[item];
                    return (
                      <li key={item} className="tile" title={item}>
                        <span className="tile-icon" aria-hidden="true">
                          {Icon ? <Icon /> : <span className="tile-mono">{MONO[item] ?? item.slice(0, 2)}</span>}
                        </span>
                        <span className="tile-name">{SHORT[item] ?? item}</span>
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
