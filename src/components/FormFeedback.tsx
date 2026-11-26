import React from 'react';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';

export interface ApiSubmissionResult {
  ok: boolean;
  id?: string;
  persisted?: boolean;
  emailDispatched?: boolean;
  emailError?: string;
  smtpConfigured?: boolean;
  missingSmtpVars?: string[];
  downloadUrl?: string;
  pdfBase64?: string;
  message?: string;
  error?: string;
}

interface FormFeedbackProps {
  result: ApiSubmissionResult | null;
}

export const FormFeedback: React.FC<FormFeedbackProps> = ({ result }) => {
  if (!result) return null;

  if (!result.ok) {
    return (
      <div
        role="alert"
        className="mt-4 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
      >
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
        <div>
          <p className="font-semibold">Submission failed</p>
          <p className="mt-0.5 text-red-800">{result.error || 'Please check the form fields and try again.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="mt-4 space-y-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
        <div>
          <p className="font-semibold">Submission recorded</p>
          {/* <p className="mt-0.5 text-emerald-900">{result.message}</p>*/}
        </div>
      </div>
      {result.smtpConfigured === false && result.missingSmtpVars && result.missingSmtpVars.length > 0 && (
        <div className="flex items-start gap-2.5 rounded-md border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-950">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
          <span>
            External SMTP email delivery is not configured yet (missing:{' '}
            <code className="font-mono-num font-medium">{result.missingSmtpVars.join(', ')}</code>). Your record has been
            saved safely to server storage.
          </span>
        </div>
      )}
      {result.smtpConfigured === true && result.emailError && (
        <div className="flex items-start gap-2.5 rounded-md border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-950">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
          <span>
            SMTP dispatch error: <code className="font-mono-num font-medium">{result.emailError}</code>
          </span>
        </div>
      )}
    </div>
  );
};
