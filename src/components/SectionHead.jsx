import { sectionNum } from '../lib/sections';

export default function SectionHead({ id, label, title, italic, intro }) {
  return (
    <header className="sec-head">
      <p className="sec-index meta"><span className="num">{sectionNum(id)}</span> / {label}</p>
      <h2 className="sec-title" id={`${id}-title`}>
        {title}{italic && <> <em>{italic}</em></>}
      </h2>
      {intro && <p className="sec-intro">{intro}</p>}
    </header>
  );
}
