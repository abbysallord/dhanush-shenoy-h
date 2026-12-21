import { FiArrowUpRight } from 'react-icons/fi';
import SectionHead from './SectionHead';
import './Writing.css';

const posts = [
  { slug: 'recursive-ai-agents-6x-cost', date: '14 Dec 2026', title: 'I expected recursive agents to win. The numbers said otherwise.' },
  { slug: 'ycombinator-2027-winter-requests-for-startups-are-out', date: '29 Oct 2026', title: 'Y Combinator 2027 Winter: Requests for Startups are out!' },
];

export default function Writing() {
  return (
    <section id="writing" className="section" aria-labelledby="writing-title">
      <div className="container">
        <SectionHead id="writing" label="Writing" title="Notes on building." />
        <div className="section-body">
          {posts.map(({ slug, date, title }) => (
            <a className="note-link" key={slug} href={`/blog/${slug}`}>
              <span className="meta">{date}</span>
              <span>{title}</span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          ))}
          <a className="arrow-link" href="/blog">Read all notes <FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
