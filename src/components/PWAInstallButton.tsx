import { Check, Copy, Smartphone, WifiOff, X } from 'lucide-react';
import React, { useState } from 'react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copied, setCopied] = useState(false);

  if (isInstalled) {
    return null;
  }

  const appUrl =
    typeof window !== 'undefined' ? window.location.origin : '';

  const handleCopyUrl = async () => {
    if (!appUrl) return;
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in sandboxed iframe
    }
  };

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
      >
        <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Install App</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
      >
        <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Install on Phone</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="install-guide-title"
                  className="text-base font-bold text-slate-900"
                >
                  Install on Phone or Package APK
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  PWA manifest, icons, and offline service worker are enabled.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs leading-relaxed text-slate-700">
              {isIOS ? (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <p className="font-semibold text-slate-900">
                    iPhone / iPad (Safari)
                  </p>
                  <ol className="mt-1.5 list-decimal space-y-1 pl-4">
                    <li>
                      Tap the <strong>Share</strong> icon in Safari.
                    </li>
                    <li>
                      Tap <strong>Add to Home Screen</strong>, then{' '}
                      <strong>Add</strong>.
                    </li>
                  </ol>
                </div>
              ) : (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <p className="font-semibold text-slate-900">
                    Option 1 — Direct Install on Android (Chrome)
                  </p>
                  <ol className="mt-1.5 list-decimal space-y-1 pl-4">
                    <li>Open the app URL in Chrome on your Android phone.</li>
                    <li>
                      Tap the browser menu (<strong>⋮</strong>) and choose{' '}
                      <strong>Install app</strong> or{' '}
                      <strong>Add to Home screen</strong>.
                    </li>
                    <li>
                      Launches full-screen with offline support and local PDF
                      export.
                    </li>
                  </ol>
                </div>
              )}

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <p className="font-semibold text-slate-900">
                  Option 2 — Download Installable Android APK
                </p>
                <ol className="mt-1.5 list-decimal space-y-1 pl-4">
                  <li>
                    Deploy the app to a <strong>public URL</strong> (e.g., Cloud
                    Run with public access, Netlify, or Vercel — login-protected
                    preview URLs block PWABuilder from reading the manifest).
                  </li>
                  <li>
                    Visit <strong>pwabuilder.com</strong>, paste your public URL,
                    and click <strong>Package for Stores → Android</strong>.
                  </li>
                  <li>
                    Download the generated package containing the installable{' '}
                    <strong>.apk</strong> file.
                  </li>
                </ol>
                {appUrl && (
                  <div className="mt-3 flex items-center gap-2">
                    <code className="block flex-1 truncate rounded-md border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] text-slate-700">
                      {appUrl}
                    </code>
                    <button
                      type="button"
                      onClick={() => void handleCopyUrl()}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-lg border border-amber-700 bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Offline Mode — Drafts and PDF export continue working locally.</span>
    </div>
  );
};
