import { Link } from 'react-router-dom';
import DocPage from '../components/DocPage';
import { LedgerLine } from '../components/Ledger';
import { POLICY_UPDATED, SITE } from '../config';
import { useClarity } from '../lib/clarity';
import { usePageMeta } from '../lib/usePageMeta';

export default function Terms() {
  usePageMeta('Terms of service, refunds and IP — Ozmeum');
  useClarity();
  const mail = <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>;

  return (
    <DocPage
      meta={`Last updated ${POLICY_UPDATED}`}
      title="Terms of service, refunds and IP"
      lede={
        <p>
          These terms cover how we build, invoice and hand over white-label calculators. The core rule is simple: you pay the ${SITE.price}{' '}
          flat fee only after you approve a working staging link, and once you pay, the build is yours to use for that client's website.
        </p>
      }
      aside={
        <div className="rounded-xl border border-white/10 bg-canvas-1 p-4 text-sm">
          <div className="space-y-1">
            <LedgerLine label="Upfront" value="$0" />
            <LedgerLine label="Fee" value={`$${SITE.price}`} />
            <LedgerLine label="Invoiced" value="after approval" strong accent />
          </div>
        </div>
      }
      sections={[
        {
          id: 'agreement',
          title: 'Agreement',
          body: (
            <p>
              These terms are an agreement between Ozmeum, an independent studio operated by {SITE.founder} (“Ozmeum”, “we”), and the
              agency or business requesting a build (“you”). By requesting a staging link or paying an Ozmeum invoice, you agree to them. A
              written email agreement for a specific project takes priority over these terms where the two differ.
            </p>
          ),
        },
        {
          id: 'service',
          title: 'What we deliver',
          body: (
            <>
              <p>
                For each request we build one custom, white-label cost calculator for one specific client website (the “Client Site”),
                styled with the brand name, color, button text and pricing you provide.
              </p>
              <p>
                We aim to deliver a live staging link within 48 hours of receiving everything we need: the Client Site URL, brand details
                and where leads should be sent. If we can't meet that, we'll tell you, and you can cancel at no cost.
              </p>
            </>
          ),
        },
        {
          id: 'fees',
          title: 'Fees and invoicing',
          body: (
            <>
              <ul>
                <li>
                  The fee is <strong>${SITE.price} USD, flat, per calculator, per Client Site</strong>.
                </li>
                <li>
                  <strong>Nothing is paid upfront.</strong> We send the invoice <strong>only after you approve the live staging link</strong>{' '}
                  in writing. A reply email saying it's approved is enough.
                </li>
                <li>Invoices are issued and paid through PayPal, and are due within 14 days.</li>
                <li>There are no subscriptions, retainers or recurring charges from Ozmeum.</li>
                <li>
                  This site never asks for card details. Payments only happen through the PayPal invoice we send you.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'revisions',
          title: 'Review and revisions',
          body: (
            <p>
              Before you approve, you can ask for changes within the original scope, such as copy, colors, button text, pricing tables or
              layout tweaks. We'll update the staging link. New calculator types or a different Client Site count as a new build.
            </p>
          ),
        },
        {
          id: 'cancellation',
          title: 'Cancellation',
          body: (
            <ul>
              <li>
                <strong>Before you approve staging:</strong> cancel at any time by email. You owe nothing, and we take the staging link
                down.
              </li>
              <li>
                <strong>After approval but before payment:</strong> you can still cancel. We void the invoice, take the staging link down,
                and no usage rights transfer.
              </li>
              <li>
                <strong>Unpaid invoices:</strong> if an invoice isn't paid within 14 days, we may void it and disable the staging link and
                hosted embed. No usage rights transfer without payment.
              </li>
            </ul>
          ),
        },
        {
          id: 'refunds',
          title: 'Refund policy',
          body: (
            <>
              <p>
                Because you see, test and approve the working calculator before you're ever invoiced, payments are normally final. We will
                give a <strong>full refund</strong> if:
              </p>
              <ul>
                <li>
                  the delivered calculator doesn't work as it did on the staging link you approved, and we can't fix it within 7 days of your
                  report, or
                </li>
                <li>you were charged twice, or charged an amount that doesn't match the agreed ${SITE.price} fee.</li>
              </ul>
              <h3>How to request a refund</h3>
              <p>
                Email {mail} within 30 days of payment with your invoice number and a short description. We reply within 2 business days.
                Approved refunds go back to your original payment method through PayPal, usually within 5 to 10 business days, depending on
                PayPal and your bank.
              </p>
              <p>
                If a build is refunded, the usage rights in the next section end, and you agree to remove the calculator from the Client Site.
              </p>
            </>
          ),
        },
        {
          id: 'ip',
          title: 'Ownership and usage rights',
          body: (
            <>
              <p>
                <strong>Once the invoice is paid in full</strong>, Ozmeum grants you a perpetual, worldwide, irrevocable, royalty-free,{' '}
                <strong>non-exclusive license with full usage rights</strong> to use, copy, modify, host, resell and sublicense the delivered
                calculator and its source code for the Client Site. That includes transferring it to your client. We deliver the complete
                source code along with the 1-line embed.
              </p>
              <ul>
                <li>
                  <strong>Your materials stay yours.</strong> Your client's name, logo, colors, copy and pricing data remain the property of
                  you or your client. You confirm you have the right to give them to us for the build.
                </li>
                <li>
                  <strong>What we keep.</strong> The license is non-exclusive because each calculator is built on Ozmeum's own reusable
                  engine and components, which we keep ownership of and use for other customers. We never reuse your client's branding,
                  content or data.
                </li>
                <li>
                  <strong>White-label confidentiality.</strong> We won't name you or your client as a customer, or show the build in a
                  portfolio, without your written permission.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'hosting',
          title: 'Hosted embed',
          body: (
            <p>
              The 1-line embed is served from our infrastructure at no ongoing cost. We work to keep it available but don't guarantee
              uninterrupted uptime. If we ever stop serving hosted embeds, we'll give at least 30 days' notice by email, and you can always
              self-host the source code you received.
            </p>
          ),
        },
        {
          id: 'responsibilities',
          title: 'Your responsibilities',
          body: (
            <ul>
              <li>
                Make sure the prices and claims shown in the calculator are accurate for your client's business. Calculator results are
                estimates, not binding quotes.
              </li>
              <li>
                Make sure the Client Site complies with the laws that apply to it, including consent rules for contacting leads (such as the
                TCPA and CAN-SPAM in the US) and a privacy policy that covers the leads it collects.
              </li>
              <li>Don't use the calculator for anything unlawful or misleading.</li>
            </ul>
          ),
        },
        {
          id: 'liability',
          title: 'Warranties and liability',
          body: (
            <>
              <p>
                After you approve and pay, the calculator is provided “as is”, apart from the fix-or-refund commitment above. We don't promise
                any particular number of leads, rankings or sales.
              </p>
              <p>
                To the extent the law allows, Ozmeum's total liability for any claim relating to a build is limited to the amount you paid
                for that build. We're not liable for indirect or consequential losses such as lost profits or lost data.
              </p>
            </>
          ),
        },
        {
          id: 'changes',
          title: 'Changes and contact',
          body: (
            <p>
              We may update these terms and will change the date at the top when we do. The version in effect when you approved a staging
              link applies to that build. Questions about these terms: {mail}. How we handle personal information is in our{' '}
              <Link to="/privacy">privacy policy</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
