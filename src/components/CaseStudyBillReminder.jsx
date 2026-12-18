import { useEffect } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';
import './Terms.css';
import './SampleReport.css';

const REPO = 'https://github.com/suryadeepbanerjeein/Bill_Reminder';

const CHECKED = [
  'Logged-out access to every user table: blocked.',
  'One household reading or changing another’s bills, payments, profiles or members: blocked.',
  'Joining someone else’s household, even as admin: blocked.',
  'Calling the app’s privileged server functions and database functions on another household: refused.',
  'Secret keys in the app’s code: none, only the public key.',
];

const FIXES = [
  ['Anyone could test a list of emails to see which had accounts.', 'Check moved behind the existing captcha and rate limit. Users see the same message.'],
  ['Malformed invite links caused a server error.', 'They now return a clean “not found”, with a unit test.'],
];

export default function CaseStudyBillReminder() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <article className="terms-page sample-page">
      <div className="container terms-container sample-container">
        <div className="terms-top">
          <a href="/" className="btn btn-line btn-sm"><FiArrowLeft aria-hidden="true" /> Back</a>
        </div>
        <h1 className="sec-title terms-title">Bill Reminder: <em>no data leaks found, two fixes shipped.</em></h1>
        <p className="meta">An independent Supabase security review of an open-source bill and EMI reminder app &middot; December 2026</p>

        <div className="sample-note">
          <strong>Real project, shared with the maintainer&rsquo;s permission.</strong>{' '}
          <a href={REPO}>Bill Reminder</a> is an open-source bill and EMI reminder app for Android and the web,
          built on Supabase.
        </div>

        <div className="terms-body">
          <section>
            <h2>At a glance</h2>
            <ul>
              <li><strong>Household isolation verified.</strong> No cross-household access found in testing.</li>
              <li><strong>Two security fixes.</strong> Merged and deployed to production the same day.</li>
              <li><strong>Non-disruptive testing.</strong> Read-only checks with two temporary test accounts, deleted afterwards.</li>
            </ul>
          </section>

          <section>
            <h2>What I verified</h2>
            <ul>
              {CHECKED.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </section>
        </div>

        <h2 className="sample-h">What I fixed</h2>
        <div className="sample-table-wrap">
          <table className="sample-table">
            <thead><tr><th>Issue (low severity)</th><th>Fix</th></tr></thead>
            <tbody>
              {FIXES.map(([issue, fix]) => (
                <tr key={issue}><td data-label="Issue">{issue}</td><td data-label="Fix">{fix}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="terms-body">
          <section>
            <h2>Outcome</h2>
            <p>
              Delivered as a <a href={`${REPO}/pull/4`}>pull request</a> with tests and deploy steps. The maintainer
              reviewed it, merged it and shipped it to production on 17 December 2026.
            </p>
          </section>

          <section>
            <h2>Building on Supabase?</h2>
            <p>
              I&rsquo;ll check whether one user can access another&rsquo;s data. Free, in 15 minutes. Email{' '}
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>. See a <a href="/sample-report">sample report</a>{' '}
              and the <a href="/terms">terms</a>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
