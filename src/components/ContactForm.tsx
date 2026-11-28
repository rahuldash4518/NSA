import React, { useState } from 'react';
import { CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import { submitEnquiry } from '../services/enquiryService';

interface FormErrors {
  fullName?: string;
  companyName?: string;
  businessEmail?: string;
  subject?: string;
  message?: string;
}

export const ContactForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState('General Enquiries');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!companyName.trim()) nextErrors.companyName = 'Company name is required.';
    if (!businessEmail.trim()) {
      nextErrors.businessEmail = 'Business email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail.trim())) {
      nextErrors.businessEmail = 'Please enter a valid email address.';
    }
    if (!subject.trim()) nextErrors.subject = 'Please provide an enquiry subject.';
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await submitEnquiry({
        fullName,
        companyName,
        businessEmail,
        enquiryType,
        subject,
        message,
        source: 'contact-form',
      });
      setSubmittedRef(response.referenceId);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setCompanyName('');
    setBusinessEmail('');
    setEnquiryType('General Enquiries');
    setSubject('');
    setMessage('');
    setErrors({});
    setSubmittedRef(null);
  };

  if (submittedRef) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-card-light text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-nsa-navy">
          Enquiry Submitted (Simulated)
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
          Thank you, <span className="font-semibold text-nsa-navy">{fullName}</span>. Your{' '}
          <span className="font-semibold text-nsa-navy">{enquiryType}</span> enquiry has passed
          client-side validation and recorded a simulated confirmation state.
        </p>
        <div className="mx-auto mt-5 max-w-md rounded-2xl border border-slate-200 bg-nsa-light p-4 text-xs text-slate-600">
          <div>
            Simulated Reference:{' '}
            <span className="font-mono font-semibold text-nsa-blue">{submittedRef}</span>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-500">
            Frontend-only scope: Actual message delivery requires future backend API integration.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-nsa-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-nsa-blue"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card-light space-y-5"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-nsa-navy mb-1.5">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-nsa-navy placeholder-slate-400 focus:outline-none ${
              errors.fullName
                ? 'border-rose-400 focus:border-rose-500'
                : 'border-slate-200 focus:border-nsa-blue'
            }`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-xs font-semibold text-nsa-navy mb-1.5">
            Company Name *
          </label>
          <input
            id="companyName"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Organization or business"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-nsa-navy placeholder-slate-400 focus:outline-none ${
              errors.companyName
                ? 'border-rose-400 focus:border-rose-500'
                : 'border-slate-200 focus:border-nsa-blue'
            }`}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-rose-600">{errors.companyName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="businessEmail"
            className="block text-xs font-semibold text-nsa-navy mb-1.5"
          >
            Business Email *
          </label>
          <input
            id="businessEmail"
            type="email"
            value={businessEmail}
            onChange={(e) => setBusinessEmail(e.target.value)}
            placeholder="name@company.com"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-nsa-navy placeholder-slate-400 focus:outline-none ${
              errors.businessEmail
                ? 'border-rose-400 focus:border-rose-500'
                : 'border-slate-200 focus:border-nsa-blue'
            }`}
          />
          {errors.businessEmail && (
            <p className="mt-1 text-xs text-rose-600">{errors.businessEmail}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiryType" className="block text-xs font-semibold text-nsa-navy mb-1.5">
            Enquiry Type
          </label>
          <select
            id="enquiryType"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-nsa-navy focus:border-nsa-blue focus:outline-none"
          >
            <option value="General Enquiries">General Enquiries</option>
            <option value="Business Enquiries">Business Enquiries</option>
            <option value="Technical Enquiries">Technical Enquiries</option>
            <option value="Partnerships">Partnerships</option>
            <option value="Pilot / Evaluation Discussion">Pilot / Evaluation Discussion</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-xs font-semibold text-nsa-navy mb-1.5">
          Subject *
        </label>
        <input
          id="subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="How can our team help?"
          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-nsa-navy placeholder-slate-400 focus:outline-none ${
            errors.subject
              ? 'border-rose-400 focus:border-rose-500'
              : 'border-slate-200 focus:border-nsa-blue'
          }`}
        />
        {errors.subject && <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold text-nsa-navy mb-1.5">
          Message *
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share details regarding your network environment, questions, or collaboration interest..."
          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-nsa-navy placeholder-slate-400 focus:outline-none resize-none ${
            errors.message
              ? 'border-rose-400 focus:border-rose-500'
              : 'border-slate-200 focus:border-nsa-blue'
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
      </div>

      <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-nsa-light px-3.5 py-2.5 text-xs text-slate-600">
        <Info className="h-4 w-4 shrink-0 text-nsa-blue mt-0.5" />
        <span>
          Frontend-only prototype form: client-side validation and simulated submission are active;
          live message delivery requires future backend integration.
        </span>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-nsa-blue px-6 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all duration-200 hover:bg-nsa-navy disabled:opacity-60"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        <span>{submitting ? 'Validating & Submitting...' : 'Submit Enquiry'}</span>
      </button>
    </form>
  );
};
