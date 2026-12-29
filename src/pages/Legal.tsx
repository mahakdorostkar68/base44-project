import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';

type LegalPageProps = {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
};

export default function LegalPage({ eyebrow, title, updated, children }: LegalPageProps) {
  return (
    <>
      <section className="border-b border-line/70 bg-ivory pb-9 pt-28 sm:pt-32">
        <div className="shell">
          <p className="eyebrow text-navy/60">{eyebrow}</p>
          <h1 className="mt-3 text-[30px] font-medium leading-tight tracking-[-0.03em] text-navy sm:text-[38px]">
            {title}
          </h1>
          <p className="mt-2 text-[12px] text-muted">Last updated {updated}</p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="shell max-w-[760px]">
          <div className="space-y-7 text-[13.5px] leading-[1.85] text-ink/75">{children}</div>
          <Link to="/" className="link-arrow mt-10">
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            Back to home
          </Link>
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" updated="December 2026">
      <div>
        <h2 className="text-[16px] font-medium text-navy">What we collect</h2>
        <p className="mt-2">
          We collect the details you submit through our enquiry forms — name, email address, phone
          number and the brief you describe — together with basic usage data such as pages viewed.
          Wishlist selections are stored in your browser only.
        </p>
      </div>
      <div>
        <h2 className="text-[16px] font-medium text-navy">How we use it</h2>
        <p className="mt-2">
          Your details are used to answer your enquiry, to share relevant properties and to arrange
          viewings. We do not sell personal data, and we do not use it for automated decisions that
          affect your rights.
        </p>
      </div>
      <div>
        <h2 className="text-[16px] font-medium text-navy">Retention and your rights</h2>
        <p className="mt-2">
          Enquiries are retained for up to twenty-four months. You may ask us to access, correct or
          delete your information at any time by writing to advisory@brightnexa.ai.
        </p>
      </div>
      <div>
        <h2 className="text-[16px] font-medium text-navy">Contact</h2>
        <p className="mt-2">
          BrightNexa AI System, Level 24, Marina Plaza, Dubai Marina, United Arab Emirates.
        </p>
      </div>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage eyebrow="Legal" title="Terms & Conditions" updated="December 2026">
      <div>
        <h2 className="text-[16px] font-medium text-navy">Use of this website</h2>
        <p className="mt-2">
          This website presents a curated portfolio of properties for information purposes. Listings,
          prices and availability are indicative and may change without notice; nothing here
          constitutes an offer capable of acceptance.
        </p>
      </div>
      <div>
        <h2 className="text-[16px] font-medium text-navy">Property information</h2>
        <p className="mt-2">
          Areas, specifications and floor plans are provided by owners and developers and are
          indicative only. Prospective purchasers should verify all details and seek independent
          legal and financial advice before contracting.
        </p>
      </div>
      <div>
        <h2 className="text-[16px] font-medium text-navy">Virtual tours and imagery</h2>
        <p className="mt-2">
          Photography and room-by-room previews are representative of the property. Full 360°
          panoramas are provided on request. Imagery may not reflect the exact unit offered.
        </p>
      </div>
      <div>
        <h2 className="text-[16px] font-medium text-navy">Intellectual property</h2>
        <p className="mt-2">
          The BrightNexa name, monogram and site content are protected. Reproduction without written
          permission is not permitted.
        </p>
      </div>
    </LegalPage>
  );
}
