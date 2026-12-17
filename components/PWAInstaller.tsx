'use client';

import { useState, useEffect } from 'react';
import { Download, Sparkles, X, Share, Smartphone } from 'lucide-react';
import { toast } from 'sonner';

export function PWAInstaller() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallBanner, setShowInstallBanner] = useState<boolean>(false);
  const [isIOS, setIsIOS] = useState<boolean>(false);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);

  useEffect(() => {
    // Register PWA Service Worker (only in production to avoid dev HMR chunk caching)
    if ('serviceWorker' in navigator) {
      if (process.env.NODE_ENV === 'production') {
        navigator.serviceWorker
          .register('/sw.js')
          .then((reg) => {
            console.log('PWA Service Worker registered:', reg.scope);
          })
          .catch((err) => {
            console.error('Service worker registration failed:', err);
          });
      } else {
        navigator.serviceWorker.getRegistrations().then((registrations) => {
          for (const registration of registrations) {
            registration.unregister();
          }
        });
      }
    }

    // Check if app is already running in standalone mode or dismissed permanently
    const hasDismissed = localStorage.getItem('filezenith_pwa_dismissed');
    if (
      hasDismissed === 'true' ||
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as any).standalone
    ) {
      setIsInstalled(true);
      return;
    }

    // Detect iOS devices (iPhone, iPad, iPod)
    const userAgent = window.navigator.userAgent;
    const isIOSDevice = /iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream;
    setIsIOS(isIOSDevice);

    if (isIOSDevice && !hasDismissed) {
      setTimeout(() => setShowInstallBanner(true), 2000);
    }

    // Capture Android & Desktop Chrome/Edge native install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (localStorage.getItem('filezenith_pwa_dismissed') !== 'true') {
        setShowInstallBanner(true);
      }
    };

    const handleCustomInstall = () => {
      setShowInstallBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('filezenith-install-app', handleCustomInstall);

    window.addEventListener('appinstalled', () => {
      setIsInstalled(true);
      setShowInstallBanner(false);
      setDeferredPrompt(null);
      localStorage.setItem('filezenith_pwa_dismissed', 'true');
      toast.success('FileZenith Mobile App installed successfully!');
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('filezenith-install-app', handleCustomInstall);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        toast.success('Installing FileZenith Mobile App to your home screen...');
        localStorage.setItem('filezenith_pwa_dismissed', 'true');
      }
      setDeferredPrompt(null);
      setShowInstallBanner(false);
    } else {
      toast.info('Open your browser menu and choose "Add to Home Screen" or "Install app".');
      setShowInstallBanner(false);
    }
  };

  const handleDismiss = () => {
    setShowInstallBanner(false);
    localStorage.setItem('filezenith_pwa_dismissed', 'true');
  };

  if (isInstalled || !showInstallBanner) return null;

  return (
    <div className="fixed bottom-24 left-4 right-4 sm:bottom-4 sm:left-auto sm:right-4 z-50 sm:max-w-sm bg-[#1e1d1c] text-white p-4.5 rounded-[14px] shadow-2xl border border-[#353431] space-y-3 animate-in slide-in-from-bottom duration-300">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-[#c93b35] flex items-center justify-center text-white shrink-0">
            <Smartphone className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-xs font-medium text-white flex items-center gap-1.5">
              <span>Install FileZenith App</span>
              <span className="text-[9px] font-mono uppercase bg-[#292826] text-[#d6d3ce] border border-[#353431] px-1.5 py-0.5 rounded-[6px]">Web App</span>
            </h4>
            <p className="text-[11px] text-[#d6d3ce] mt-0.5">
              {isIOS
                ? 'Add FileZenith to your iPhone / iPad Home Screen for fast access to browser tools.'
                : 'Install FileZenith for quick Home Screen access to cached browser-based tools.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          className="text-[#a8a49e] hover:text-white p-1.5 rounded-[6px] transition-colors cursor-pointer"
          aria-label="Dismiss install banner"
          title="Dismiss"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* iOS Safari Mobile Instruction Banner */}
      {isIOS ? (
        <div className="bg-[#292826] p-3 rounded-[10px] border border-[#353431] text-xs text-[#d6d3ce] space-y-1.5">
          <p className="font-medium text-white flex items-center gap-1">
            <Share className="w-3.5 h-3.5 text-[#c93b35]" /> How to install on iOS Safari:
          </p>
          <ol className="list-decimal list-inside text-[11px] text-[#d6d3ce] space-y-1">
            <li>Tap the <strong className="text-white">Share</strong> button at bottom of Safari</li>
            <li>Scroll down &amp; tap <strong className="text-white">&quot;Add to Home Screen&quot;</strong></li>
          </ol>
        </div>
      ) : (
        /* Android & Desktop 1-Click Installation Button */
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={handleInstallClick}
            className="flex-1 py-2.5 px-4 rounded-[8px] bg-white hover:bg-[#faf9f7] text-[#242322] font-medium text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Install App to Home Screen
          </button>
          <button
            onClick={handleDismiss}
            className="py-2.5 px-3.5 rounded-[8px] bg-[#292826] hover:bg-[#353431] border border-[#353431] text-[#d6d3ce] font-medium text-xs transition-colors cursor-pointer"
          >
            Later
          </button>
        </div>
      )}
    </div>
  );
}

