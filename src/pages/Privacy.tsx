import { Link } from 'react-router-dom';
import DocPage from '../components/DocPage';
import { POLICY_UPDATED, SITE } from '../config';
import { useClarity } from '../lib/clarity';
import { usePageMeta } from '../lib/usePageMeta';

export default function Privacy() {
  usePageMeta('Privacy policy — Ozmeum');
  useClarity();
  const mail = <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>;

  return (
    <DocPage
      meta={`Last updated ${POLICY_UPDATED}`}
      title="Privacy policy"
      lede={
        <p>
          This policy explains what information Ozmeum collects, why, and who processes it. The short version: we collect what you send us
          in the staging request form, we use Microsoft Clarity on our marketing pages, and the widgets we build for your clients contain no
          analytics, no cookies and no lead storage at all.
        </p>
      }
      sections={[
        {
          id: 'who',
          title: 'Who we are',
          body: (
            <>
              <p>
                Ozmeum (“we”, “us”) is an independent frontend engineering studio founded and operated by {SITE.founder}. For anything in
                this policy, contact {mail}.
              </p>
              <p>This policy covers:</p>
              <ul>
                <li>
                  <strong>Marketing pages:</strong> ozmeum.com, /about, /privacy and /terms
                </li>
                <li>
                  <strong>Prospect demo pages:</strong> private links under /p/ that we prepare for agencies
                </li>
                <li>
                  <strong>Embedded widgets:</strong> the white-label calculators served from /embed/ on our clients' websites
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'requests',
          title: 'Staging requests you send us',
          body: (
            <>
              <p>
                When you use the “Request a staging link” form, we collect what you type: your name, work email, agency name, your client's
                website, the calculator type, where leads should go, and any notes.
              </p>
              <p>
                The form is processed by <strong>Web3Forms</strong>, a form-to-email service that delivers your submission to our inbox (
                <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">
                  Web3Forms privacy policy
                </a>
                ). If the form can't reach Web3Forms, it opens your own email app instead, and the message is sent by your email provider.
              </p>
              <p>
                We use this information only to reply to you, build and deliver the calculator, send the invoice and keep business records.
                We keep it for as long as we're working together and as long as we need to for tax and accounting records. You can ask us to
                delete it at any time, unless we're legally required to keep it.
              </p>
            </>
          ),
        },
        {
          id: 'analytics',
          title: 'Analytics on marketing pages',
          body: (
            <>
              <p>
                On our marketing pages only (ozmeum.com, /about, /privacy and /terms), we use <strong>Microsoft Clarity</strong> to understand
                how visitors use the site, so we can improve it. Clarity records things like clicks, scrolling, mouse movement, pages viewed,
                device and browser type, and approximate location, and can produce session replays. By default it masks text you type
                into forms.
              </p>
              <p>
                Clarity sets cookies (for example <code className="font-mono text-sm text-fg">_clck</code> and{' '}
                <code className="font-mono text-sm text-fg">_clsk</code>) to recognize returning visits. Microsoft processes this data under
                the{' '}
                <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer">
                  Microsoft Privacy Statement
                </a>
                . You can block or delete these cookies in your browser settings at any time. Blocking them does not affect how the site
                works.
              </p>
              <p>
                Clarity is <strong>not</strong> loaded on prospect demo pages (/p/) or inside embedded widgets (/embed/).
              </p>
            </>
          ),
        },
        {
          id: 'widgets',
          title: 'Embedded widgets on client websites',
          body: (
            <>
              <p>
                The calculators we build run inside an isolated iframe served from /embed/. Inside those widgets there are{' '}
                <strong>no analytics, no cookies, no local storage, no tracking pixels and no third-party scripts</strong>. Fonts are
                served from our own domain, not from Google.
              </p>
              <p>
                When a visitor submits their details in a widget, those details go{' '}
                <strong>directly from the visitor's browser to the webhook chosen by the business that owns the website</strong>, such as
                their GoHighLevel, Zapier, Make or HubSpot account. Ozmeum does not receive, see or store that lead information.
              </p>
              <p>
                The business that embeds the widget decides what happens to its leads and is responsible for them under its own privacy
                policy. If you submitted your details through a calculator on a business's website, contact that business about your data.
              </p>
            </>
          ),
        },
        {
          id: 'prospect',
          title: 'Prospect demo pages',
          body: (
            <p>
              Private demo pages under /p/ show a sample calculator for an agency's client. They are hidden from search engines and carry no
              analytics. Their lead forms run in preview mode and send nothing anywhere, unless we've connected that demo to a webhook at the
              agency's request.
            </p>
          ),
        },
        {
          id: 'hosting',
          title: 'Hosting and payments',
          body: (
            <>
              <p>
                Our site is hosted on <strong>Cloudflare</strong>. Like any web host, Cloudflare processes technical data such as IP
                addresses and browser details to deliver pages and protect against abuse (
                <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">
                  Cloudflare privacy policy
                </a>
                ).
              </p>
              <p>
                Invoices are paid through <strong>PayPal</strong>. PayPal processes your payment details under its own privacy policy. We
                never see or store your card or bank details. We only receive the payment confirmation, your name, email address and the
                amount paid.
              </p>
            </>
          ),
        },
        {
          id: 'sharing',
          title: 'What we never do',
          body: (
            <ul>
              <li>We don't sell or rent personal information</li>
              <li>We don't share it with advertisers or use it for ad targeting</li>
              <li>We don't add you to marketing lists without asking</li>
            </ul>
          ),
        },
        {
          id: 'rights',
          title: 'Your rights',
          body: (
            <>
              <p>
                You can ask us to show you, correct or delete the personal information we hold about you, or to stop using it. Depending on
                where you live, for example California, the EU or the UK, you may have additional rights under laws such as the CCPA or GDPR.
              </p>
              <p>Email {mail} and we'll respond within 30 days.</p>
            </>
          ),
        },
        {
          id: 'children',
          title: 'Children',
          body: <p>Ozmeum is a business service for agencies. It isn't directed at children, and we don't knowingly collect information from anyone under 16.</p>,
        },
        {
          id: 'changes',
          title: 'Changes to this policy',
          body: (
            <p>
              If we change how we handle information, we'll update this page and the date at the top. Significant changes will be
              highlighted here. Related: our <Link to="/terms">terms of service and refund policy</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
