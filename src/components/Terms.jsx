import { useEffect } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';
import './Terms.css';

export default function Terms() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <article className="terms-page">
      <div className="container terms-container">
        <div className="terms-top">
          <a href="/" className="btn btn-line btn-sm"><FiArrowLeft aria-hidden="true" /> Back</a>
        </div>
        <h1 className="sec-title terms-title">Terms <em>&amp; refunds.</em></h1>
        <p className="meta">Last updated 21 December 2026</p>

        <div className="terms-body">
          <section>
            <h2>Who I am</h2>
            <p>
              I am Dhanush Shenoy H, an independent software developer based in Karnataka, India.
              You can reach me at <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
            </p>
          </section>

          <section>
            <h2>What I offer</h2>
            <p>
              Fixed-price software development; backend and database security reviews and fixes
              (for example, Supabase access rules); and data tools. I also publish actors on Apify.
              Paid usage of those actors is billed by Apify under Apify&rsquo;s own terms, not these.
            </p>
          </section>

          <section>
            <h2>How work starts</h2>
            <p>
              Before any work begins, we agree a written scope and a fixed price. Free initial checks
              happen only with your written consent. They are read-only, use two test accounts, and
              report counts, not contents (see a <a href="/sample-report">sample report</a>). Findings stay private. I do not retain customer records or files. I delete working notes, including counts and status codes, after 30 days.
            </p>
          </section>

          <section>
            <h2>Payment</h2>
            <p>
              I invoice in USD, EUR or GBP, payable via Wise or bank transfer. For projects over $300,
              50% is due upfront. Otherwise, payment is due on delivery, once the agreed re-test passes.
            </p>
          </section>

          <section>
            <h2>Refunds</h2>
            <ul>
              <li>If I do not deliver the agreed scope, I refund the full unearned amount.</li>
              <li>An upfront payment is fully refundable if you cancel before work starts.</li>
              <li>
                Once work is delivered and accepted, there is no refund. Defects in the delivered work
                are fixed free of charge for 14 days after delivery.
              </li>
            </ul>
          </section>

          <section>
            <h2>Confidentiality</h2>
            <p>
              Your code, data and anything I learn about your systems stay confidential. I do not share
              them or use them for anything other than the agreed work.
            </p>
          </section>

          <section>
            <h2>Liability</h2>
            <p>My total liability for any engagement is limited to the fee you paid for it.</p>
          </section>

          <section>
            <h2>Governing law</h2>
            <p>These terms are governed by the laws of India, with courts in Karnataka having jurisdiction.</p>
          </section>
        </div>
      </div>
    </article>
  );
}
