import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import DocPage from '../components/DocPage';
import { useClaim } from '../components/claim/ClaimContext';
import { SITE } from '../config';
import { useClarity } from '../lib/clarity';
import { usePageMeta } from '../lib/usePageMeta';

export default function About() {
  usePageMeta('About Ozmeum — an independent studio for agency lead calculators');
  useClarity();
  const { openClaim } = useClaim();

  return (
    <DocPage
      meta="About"
      title="An independent studio that builds one thing well"
      lede={
        <p>
          Ozmeum is an independent frontend engineering micro-studio founded by {SITE.founder}. We build fast, zero-bloat, white-label cost
          estimate widgets for SEO and web agencies, and nothing else.
        </p>
      }
      sections={[
        {
          id: 'who',
          title: 'Who you work with',
          body: (
            <>
              <p>
                Ozmeum is founder-led. When you send a staging request, {SITE.founder} reads it, builds the calculator and answers your
                questions directly. There is no sales team and no account manager between you and the person writing the code.
              </p>
              <p>
                You won't find team photos or an office address on this site, because we're not going to invent either. The best way to
                reach us is email: <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
              </p>
            </>
          ),
        },
        {
          id: 'what',
          title: 'What we build',
          body: (
            <>
              <p>
                Interactive cost calculators that local service businesses put on their websites to turn search traffic into qualified
                leads. Today that means four industries:
              </p>
              <ul>
                <li>Roof replacement cost estimators</li>
                <li>Solar and battery savings calculators</li>
                <li>Kitchen and bath remodel budget estimators</li>
                <li>MedSpa and dental treatment cost and financing calculators</li>
              </ul>
              <p>
                Every build carries your client's name, colors and button text, and <strong>no Ozmeum branding</strong> anywhere. It drops into
                WordPress, Webflow, GoHighLevel, Wix or Shopify with one line of HTML, loads lazily so it doesn't slow the page down, and sends
                leads straight to your client's CRM webhook. We don't store lead data.
              </p>
            </>
          ),
        },
        {
          id: 'model',
          title: 'How the zero-risk model works',
          body: (
            <>
              <ul>
                <li>
                  <strong>$0 upfront.</strong> Send us the client's website, brand color and where leads should go. No card, no deposit.
                </li>
                <li>
                  <strong>Review it live first.</strong> Within 48 hours you get a working staging link with the client's branding and
                  pricing. Click through it, ask for changes, show it to your client.
                </li>
                <li>
                  <strong>Pay only after you approve.</strong> The ${SITE.price} flat invoice is sent only once you've approved the staging
                  link. If it isn't right, you don't pay.
                </li>
                <li>
                  <strong>Full source code handover.</strong> After payment you get the 1-line embed and the complete source code, with
                  full usage rights for that client's website. Details are in our <Link to="/terms">terms</Link>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'not',
          title: 'What we don’t do',
          body: (
            <ul>
              <li>No monthly fees, retainers or long contracts</li>
              <li>No Ozmeum logo, “powered by” line or backlink in your client's widget</li>
              <li>No analytics, cookies or lead storage inside the embedded widget</li>
              <li>No fake testimonials or made-up numbers on this site</li>
            </ul>
          ),
        },
        {
          id: 'contact',
          title: 'Get in touch',
          body: (
            <>
              <p>
                Email <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>, or request a staging link for one of your clients and
                see the work before you decide anything.
              </p>
              <button type="button" onClick={() => openClaim({ source: 'about' })} className="btn-primary mt-6">
                Request a staging link <ArrowRight className="h-4 w-4" />
              </button>
            </>
          ),
        },
      ]}
    />
  );
}
