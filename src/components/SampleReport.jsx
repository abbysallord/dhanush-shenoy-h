import { useEffect } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import './Terms.css';
import './SampleReport.css';

const FINDINGS = [
  ['1', 'Critical', 'messages (table)', 'RLS disabled', 'Logged out: 95 rows visible. Logged out could also insert a message posing as test user B (HTTP 201), and A edited one of B’s messages', 'Anyone can read all DMs and send messages as anyone', 'Enable RLS, sender/recipient policies, revoke from anon'],
  ['2', 'Critical', 'profiles', 'using (true) select policy, to public', 'Logged out: 26 rows, incl. phone, plan, is_admin columns', 'Every user’s phone number is public; user ids feed #3', 'Owner-only select, revoke from anon'],
  ['3', 'Critical', 'rpc/get_invoices(p_user_id)', 'Security definer, callable by anon, trusts its argument, search_path not pinned', 'Logged out, with B’s id: B’s invoice returned (1 row)', 'Anyone can read any user’s invoices (amounts, card last 4)', 'Invoker function using auth.uid(), no id argument, revoke from anon'],
  ['4', 'Critical', 'billing_overview (view)', 'View runs as its owner, bypasses invoices RLS', 'Logged out: 26 rows. Test user A: 26 rows through the view vs 1 through invoices', 'Every user’s invoice count and total spend is public', 'security_invoker = true, revoke from anon'],
  ['5', 'Critical', 'bucket uploads', 'Public bucket plus an “Anyone can view uploads” policy, holding transcripts and ID scans', 'Logged out: 26 user folders listed; B’s test file readable with no login (HTTP 200); A listed and uploaded into B’s folder', 'Anyone can download every user’s documents; any user can plant files in another’s folder', 'Private bucket, per-user folder policies, signed URLs'],
  ['6', 'High', 'invoices', 'Insert policy with check (true)', 'A created an invoice owned by B (HTTP 201)', 'Any user can create fake invoices for anyone', 'Remove client insert; server writes invoices'],
  ['7', 'High', 'profiles.is_admin, profiles.plan', 'Update policy limits rows, not columns', 'A set its own is_admin = true and plan = ‘pro’ (own test row only)', 'Any user can make themselves admin or upgrade for free', 'Column grants: users can only update name, school, phone'],
  ['8', 'Low', 'auth', 'Email confirmation off', 'mailer_autoconfirm: true', 'Sign-ups with someone else’s email work', 'Turn on Confirm email'],
];

const RETEST = [
  ['1', 'Logged out: 95 messages, anon insert 201', 'Logged out: 401 for read and insert. A posting as B: 403', 'Closed'],
  ['2', 'Logged out: 26 profiles', 'Logged out: 401. A sees 1 (own)', 'Closed'],
  ['3', 'Logged out with B’s id: 1 invoice', 'Old signature gone (404); new get_invoices() gives A only A’s invoice', 'Closed'],
  ['4', 'Logged out: 26 rows; A: 26 via view', 'Logged out: 401. A: 1 via view = 1 via base table', 'Closed'],
  ['5', '26 folders listed logged out; public URL 200', 'Logged out lists 0; public URL 400; A can’t list or upload into B’s folder', 'Closed'],
  ['6', 'A created invoice for B (201)', '403', 'Closed'],
  ['7', 'A set own is_admin and plan', 'Permission denied; A can still edit own display name', 'Closed'],
  ['8', 'Autoconfirm on', 'Not changed (dashboard setting, founder’s call)', 'Open (Low)'],
];

export default function SampleReport() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <article className="terms-page sample-page">
      <div className="container terms-container sample-container">
        <div className="terms-top">
          <a href="/" className="btn btn-line btn-sm"><FiArrowLeft aria-hidden="true" /> Back</a>
        </div>
        <h1 className="sec-title terms-title">Sample report: <em>StudyBuddy.</em></h1>
        <p className="meta">Supabase access-rule check &middot; tested 13 December 2026</p>

        <div className="sample-note">
          <strong>This is a sample, not a client.</strong> StudyBuddy is a deliberately leaky demo app I built
          on a local Supabase stack, with invented data (24 fake students). Every number below was measured on it
          using the same tools I use for client work. This full example includes paid work.
        </div>

        <div className="terms-body">
          <section>
            <h2>Free check</h2>
            <p>With written permission, I spend 15 minutes on one agreed user flow using two test accounts. You get a short written summary. For example, in this demo, a logged-out visitor could read private messages.</p>
          </section>
          <section>
            <h2>Paid example</h2>
            <p>The rest of this report covers the wider demo, changes and re-test. For client work we agree on the scope and price first. Evidence uses counts and status codes without storing customer records or files.</p>
          </section>

          <section>
            <h2>Summary</h2>
            <ul>
              <li>
                <strong>8 issues, 5 critical.</strong> A logged-out visitor, using only the public key from the website,
                could read every user&rsquo;s direct messages (95 rows), every profile including phone numbers (26 rows),
                everyone&rsquo;s billing totals, and list and download every uploaded transcript and ID scan.
              </li>
              <li>
                Done right: <code>notes</code>. Logged out sees 0, and test user A sees only A&rsquo;s own note. That is
                the pattern for everything else.
              </li>
              <li>No secret or <code>service_role</code> key found in the website&rsquo;s JavaScript.</li>
            </ul>
          </section>
        </div>

        <h2 className="sample-h">Findings</h2>
        <div className="sample-table-wrap">
          <table className="sample-table">
            <thead>
              <tr><th>#</th><th>Severity</th><th>Where</th><th>Finding</th><th>Evidence (counts only)</th><th>Impact</th><th>Fix</th></tr>
            </thead>
            <tbody>
              {FINDINGS.map(([n, sev, where, finding, evidence, impact, fix]) => (
                <tr key={n}>
                  <td data-label="#">{n}</td>
                  <td data-label="Severity"><span className={`sev sev-${sev.toLowerCase()}`}>{sev}</span></td>
                  <td data-label="Where"><code>{where}</code></td>
                  <td data-label="Finding">{finding}</td>
                  <td data-label="Evidence">{evidence}</td>
                  <td data-label="Impact">{impact}</td>
                  <td data-label="Fix">{fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="sample-small">
          Critical: a logged-out visitor can read or change user data, or a secret key is exposed. High: one user can
          read or change another user&rsquo;s data. Low: hardening.
        </p>

        <h2 className="sample-h">Re-test after the fix</h2>
        <p className="sample-small">
          One migration applied, then the same checks re-run with the same two test accounts. The database audit
          afterwards showed 0 critical, high or medium rows, and the <code>notes</code> table still worked as before.
        </p>
        <div className="sample-table-wrap">
          <table className="sample-table">
            <thead><tr><th>#</th><th>Before</th><th>After</th><th>Status</th></tr></thead>
            <tbody>
              {RETEST.map(([n, before, after, status]) => (
                <tr key={n}><td data-label="#">{n}</td><td data-label="Before">{before}</td><td data-label="After">{after}</td><td data-label="Status">{status}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="terms-body">
          <section>
            <h2>App changes</h2>
            <p>
              Three small frontend changes came with the fix: call <code>get_invoices()</code> without a user id,
              use signed URLs instead of public ones for uploads, and move invoice creation from the browser to a
              server route.
            </p>
          </section>

          <section>
            <h2>Not tested</h2>
            <ul>
              <li>Anything outside the app and its Supabase project, such as other services or the payment provider.</li>
              <li>Realtime: the app joins a broadcast channel without <code>private: true</code>. Marked &ldquo;needs review&rdquo;, not a finding.</li>
              <li>Load, brute force, social engineering, or the Supabase platform itself.</li>
              <li>This is a point-in-time check of access rules, not a full security audit.</li>
            </ul>
          </section>

          <section>
            <h2>Data handling</h2>
            <p>
              Evidence is counts and status codes only. You delete the two test accounts afterwards. Working notes are
              deleted after 30 days, and nothing is published or shared.
            </p>
          </section>

          <section>
            <h2>The offer</h2>
            <p>
              For StudyBuddy the fix would be $300 fixed, done within 48 hours: migration SQL for every finding, the
              app changes, and a re-test with an updated report. Payment is due after the re-test passes.
              <a href="/#contact">Request a free 15-minute check</a>. See <a href="/terms">terms and refunds</a>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
