import { useEffect } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';
import './Terms.css';
import './SampleReport.css';

const REPO = 'https://github.com/suryadeepbanerjeein/Bill_Reminder';

const TESTED = [
  ['Logged out, every user table (profiles, households, household_members, bills, bill_occurrences, categories, reminder rules, scheduled reminders, push_tokens)', 'All blocked. Only category_presets is public, which is correct.'],
  ['Test user A reading or writing B’s bills, occurrences, profile and membership', 'Blocked by RLS'],
  ['A joining B’s household as member, admin or super_admin', 'Blocked'],
  ['A calling privileged edge functions on B’s household (invite-member, transfer-ownership, delete-household, accept-invite)', '403, with ownership checks'],
  ['A calling the SECURITY DEFINER functions mark_occurrence_paid and delete_occurrence_transaction on B’s occurrence', '“Not authorized”; B’s row untouched'],
  ['Client bundle and auth settings', 'Only the anon key, no service_role key. GraphQL off, email confirmation on, anonymous sign-ins off.'],
];

const FINDINGS = [
  ['1', 'Low', 'The user_exists RPC could be called without logging in, so a list of emails could be tested in bulk for accounts.', 'user_exists is now service-role only (migration 078). The forgot-password “No account found” message stays, but comes from the existing Turnstile and rate-limit guard (5 per 15 minutes per IP). Same UX.'],
  ['2', 'Low', 'Malformed invite codes returned HTTP 500.', 'accept-invite-by-code and leave-household-by-code return 404 for non-UUID codes, through a shared isUuid() helper with a unit test.'],
];

export default function CaseStudyBillReminder() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <article className="terms-page sample-page">
      <div className="container terms-container sample-container">
        <div className="terms-top">
          <a href="/" className="btn btn-line btn-sm"><FiArrowLeft aria-hidden="true" /> Back</a>
        </div>
        <h1 className="sec-title terms-title">Case study: <em>Bill Reminder.</em></h1>
        <p className="meta">Supabase access-rule check and fixes &middot; December 2026</p>

        <div className="sample-note">
          <strong>A real project, featured with the maintainer&rsquo;s permission.</strong>{' '}
          <a href={REPO}>Bill Reminder</a> is an open-source bill and EMI reminder app for Android and the web by
          Suryadeep Banerjee, built on Supabase.
        </div>

        <div className="terms-body">
          <section>
            <h2>Scope</h2>
            <p>
              Agreed in writing. Read-only towards real users, using two test accounts I created in separate
              households. Findings come from row counts and HTTP status codes; no real user data was opened or kept.
              Both test accounts were deleted at the end through the app&rsquo;s own delete-account function.
            </p>
          </section>

          <section>
            <h2>Result</h2>
            <p>
              The core data isolation held. One household could not read or change another&rsquo;s data, and
              logged-out visitors could not read any user table. That is the hard part, and it was done right.
            </p>
          </section>
        </div>

        <h2 className="sample-h">What I tested</h2>
        <div className="sample-table-wrap">
          <table className="sample-table">
            <thead><tr><th>Check</th><th>Result</th></tr></thead>
            <tbody>
              {TESTED.map(([check, result]) => (
                <tr key={check}><td data-label="Check">{check}</td><td data-label="Result">{result}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="sample-h">Findings and fixes</h2>
        <div className="sample-table-wrap">
          <table className="sample-table">
            <thead><tr><th>#</th><th>Severity</th><th>Finding</th><th>Fix shipped</th></tr></thead>
            <tbody>
              {FINDINGS.map(([n, sev, finding, fix]) => (
                <tr key={n}>
                  <td data-label="#">{n}</td>
                  <td data-label="Severity"><span className={`sev sev-${sev.toLowerCase()}`}>{sev}</span></td>
                  <td data-label="Finding">{finding}</td>
                  <td data-label="Fix shipped">{fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="sample-small">Low: hardening, not a data leak.</p>

        <div className="sample-note">
          <strong>A correction.</strong> My first report also said invite codes might be brute-forced. Reading the
          code showed that was wrong: they are 128-bit UUIDs and the endpoint was already rate-limited. I said so in
          the pull request.
        </div>

        <div className="terms-body">
          <section>
            <h2>Outcome</h2>
            <p>
              I contributed the fixes as a <a href={`${REPO}/pull/4`}>pull request</a>. The maintainer reviewed and
              tested it, merged it, applied the migration and deployed it to production on 17 December 2026.
              Follow-up work is tracked in <a href={`${REPO}/issues/5`}>issue #5</a>.
            </p>
          </section>

          <section>
            <h2>Want the same check?</h2>
            <p>
              Email <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> for a free 15-minute check of your
              Supabase access rules. See a <a href="/sample-report">sample report</a> and the{' '}
              <a href="/terms">terms and refunds</a>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
