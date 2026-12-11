"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : `Copy ${email}`}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-canvas px-4 font-mono text-xs uppercase tracking-wider font-medium text-ink tactile-surface"
    >
      {copied ? (
        <>
          <Check aria-hidden="true" className="h-4 w-4 text-primary" />
          <span className="text-primary">Tersalin</span>
        </>
      ) : (
        <>
          <Copy aria-hidden="true" className="h-4 w-4 text-primary" />
          <span>Salin Email</span>
        </>
      )}
    </button>
  );
}
