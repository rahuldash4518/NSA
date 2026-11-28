import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy (Draft) | NSA' : 'Terms of Use (Draft) | NSA';
  const description = isPrivacy
    ? 'Draft privacy policy placeholder for the NSA cybersecurity platform website.'
    : 'Draft terms of use placeholder for the NSA cybersecurity platform website.';

  usePageMeta(title, description);

  return (
    <div className="bg-nsa-light pt-32 pb-20 text-nsa-navy sm:pt-40 sm:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-nsa-blue hover:text-nsa-navy transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-card-light">
          <div className="inline-flex items-center gap-2 rounded-full border border-nsa-blue/25 bg-nsa-light px-3 py-1 text-xs font-semibold text-nsa-blue">
            <FileText className="h-3.5 w-3.5" />
            <span>Editable Draft Placeholder</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-nsa-navy">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
          </h1>
          <p className="mt-2 text-xs font-mono text-slate-500">
            Status: Editable Informational Draft · Frontend Prototype Release
          </p>

          <div className="mt-6 space-y-5 text-sm sm:text-base leading-relaxed text-slate-600">
            {isPrivacy ? (
              <>
                <p>
                  This draft Privacy Policy is provided as an editable informational placeholder for
                  NSA&apos;s corporate website. Replace this content with approved legal language
                  prior to production launch and backend form activation.
                </p>
                <div>
                  <h2 className="font-display text-lg font-bold text-nsa-navy">
                    1. Frontend Demonstration Scope
                  </h2>
                  <p className="mt-1.5">
                    The current release operates strictly as a frontend website without active
                    database storage, user authentication, or backend message transmission. Entries
                    submitted through enquiry or demo forms are simulated locally in the browser.
                  </p>
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-nsa-navy">
                    2. Future Contact &amp; Enquiry Processing
                  </h2>
                  <p className="mt-1.5">
                    When backend enquiry services are connected in future phases, this section
                    should document how business contact details submitted via the Support page are
                    stored, retained, and protected.
                  </p>
                </div>
              </>
            ) : (
              <>
                <p>
                  These draft Terms of Use serve as an editable placeholder for NSA&apos;s
                  corporate website. Update this document with organization-approved terms prior to
                  commercial deployment.
                </p>
                <div>
                  <h2 className="font-display text-lg font-bold text-nsa-navy">
                    1. Informational Purpose &amp; Development Stage
                  </h2>
                  <p className="mt-1.5">
                    Information presented on this website describes NSA&apos;s cybersecurity
                    technology initiative and proposed platform capabilities currently under
                    development. Nothing on this site constitutes a binding offer or representation
                    of commercially available service guarantees.
                  </p>
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-nsa-navy">
                    2. Third-Party Technology References
                  </h2>
                  <p className="mt-1.5">
                    References to Cisco and Fortinet reflect initial architectural development
                    targets for network configuration auditing and do not imply endorsement or
                    official partnership.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
