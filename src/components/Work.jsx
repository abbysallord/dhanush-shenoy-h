import { useRef, useState } from 'react';
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiArrowUpRight, FiRotateCcw } from 'react-icons/fi';
import { track } from '@vercel/analytics';
import SectionHead from './SectionHead';
import './Work.css';

const steps = [
  {
    title: 'The enquiry',
    messages: [
      'Hi! We just got the keys to a 2BHK in Bejai. Can you help with the interiors?',
      'Congratulations! Which rooms are you planning to redo, and what budget do you have in mind?',
      'Kitchen and living room. Around ₹6 lakh.',
    ],
    next: 'Pick a time',
  },
  {
    title: 'The booking',
    messages: [
      'Can we talk to a designer this week?',
      'Yes, we have two openings on Thursday. Would 11 am or 4 pm work for a 20-minute call?',
    ],
    next: '4 pm',
  },
  {
    title: 'The handoff',
    messages: ['{time} would be perfect.', 'You’re booked for Thursday at {time}. I’ll share your brief with the designer before the call.'],
    brief: '2BHK in Bejai · Kitchen and living room · ₹6 lakh budget · Thursday, {time}',
    next: 'Replay',
  },
];

function BookingExample() {
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState('4 pm');
  const nextButton = useRef(null);
  const step = steps[index];
  const selectTime = (slot) => {
    setTime(slot);
    setIndex(2);
    nextButton.current.focus({ preventScroll: true });
  };
  return (
    <div className="booking-example" role="group" aria-label="Example WhatsApp conversation">
      <div className="booking-head">
        <svg viewBox="0 0 36 36" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M3 33V18a15 15 0 0 1 30 0v15H3Zm6 0V18a9 9 0 0 1 18 0v15M15 33V18a3 3 0 0 1 6 0v15" />
        </svg>
        <span>Design studio <small>WhatsApp example</small></span>
        <span className="meta">0{index + 1} / 0{steps.length}</span>
      </div>
      <div className="booking-progress" style={{ '--progress': (index + 1) / steps.length }} />
      <div className="booking-thread" aria-live="polite" aria-atomic="true">
        {steps.map(({ title, messages, brief }, n) => (
          <div className="booking-chat" key={title} aria-hidden={n !== index}>
            <h3 className="meta">{title}</h3>
            {messages.map((text, i) => (
              <p key={text} className={i % 2 ? 'studio' : 'customer'} style={{ '--order': i }}>
                <span className="sr-only">{i % 2 ? 'Studio assistant. ' : 'Customer. '}</span>{text.replace('{time}', time)}
              </p>
            ))}
            {brief && <p className="booking-brief"><strong>For the designer</strong>{brief.replace('{time}', time)}</p>}
          </div>
        ))}
      </div>
      <div className="booking-controls">
        <button type="button" disabled={!index} onClick={() => {
          setIndex(index - 1);
          if (index === 1) nextButton.current.focus({ preventScroll: true });
        }}><FiArrowLeft aria-hidden="true" /> Back</button>
        {index === 1 && <button type="button" onClick={() => selectTime('11 am')}>11 am</button>}
        <button type="button" ref={nextButton} onClick={() => index === 1 ? selectTime(step.next) : setIndex((index + 1) % steps.length)}>
          {step.next} {step.brief ? <FiRotateCcw aria-hidden="true" /> : index === 0 && <FiArrowRight aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}

export default function Work({ onPilot }) {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <SectionHead id="services" label="Work with me" title="From WhatsApp to" italic="a booked call." />
        <div className="booking">
          <div className="booking-copy">
            <h3>For interior design studios</h3>
            <p>When you’re on a site visit, a new enquiry can sit unanswered for hours.</p>
            <p>I’m looking for a studio to pilot a WhatsApp assistant. It asks about the space, location and budget, offers a time from your calendar and sends you a brief before the call.</p>
            <a href="#contact" className="btn btn-solid" onClick={() => {
              onPilot();
              track('Pilot enquiry clicked');
            }}>Discuss a pilot <FiArrowDown aria-hidden="true" /></a>
          </div>
          <BookingExample />
        </div>
        <div className="work-other">
          <p>I also review Supabase access rules for founders.</p>
          <a className="arrow-link" href="/sample-report">Sample report <FiArrowUpRight aria-hidden="true" /></a>
          <a className="arrow-link" href="/terms">Terms &amp; refunds <FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
