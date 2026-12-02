// Device policy: NexSpiro does not run on phones, and on tablets it runs in landscape only.
//  - phone  → the app is not mounted at all; a notice replaces it
//  - tablet in portrait → the app stays mounted (nothing is lost) under a "rotate" cover
//  - desktop / laptop (any window size) → unaffected
import { useEffect, useState } from 'react';
import { Icon } from './icons';

export type DeviceClass = 'desktop' | 'tablet' | 'phone';

export function detectDevice(): DeviceClass {
  if (typeof window === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const touch = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 1 && matchMedia('(hover: none)').matches);
  if (/iPhone|iPod|Android.*Mobile|Windows Phone|Mobile Safari.*Mobile/i.test(ua) && !/iPad|Tablet/i.test(ua)) return 'phone';
  if (!touch) return 'desktop';
  const short = Math.min(screen.width, screen.height);
  return short < 600 ? 'phone' : 'tablet';
}

export function useDevice() {
  const [state, set] = useState(() => ({ cls: detectDevice(), landscape: window.innerWidth >= window.innerHeight }));
  useEffect(() => {
    const on = () => set({ cls: detectDevice(), landscape: window.innerWidth >= window.innerHeight });
    window.addEventListener('resize', on); window.addEventListener('orientationchange', on);
    return () => { window.removeEventListener('resize', on); window.removeEventListener('orientationchange', on); };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.device = state.cls;
    // ask the OS to hold landscape where it lets us (installed / fullscreen web apps); the cover below is the fallback
    if (state.cls === 'tablet') { try { void (screen.orientation as any)?.lock?.('landscape').catch(() => {}); } catch { /* not supported */ } }
  }, [state.cls]);
  return state;
}

function Notice({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="dg-cover" role="alert">
      <div className="dg-card">
        <Icon name={icon} size={34} />
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  );
}

export function PhoneBlock() {
  return <Notice icon="device" title="NexSpiro isn't available on phones" text="Open NexSpiro on a tablet (landscape) or a computer. Slicing and print preparation need more room than a phone screen offers." />;
}

export function RotateCover() {
  return <Notice icon="rotate" title="Rotate your tablet" text="NexSpiro works in landscape only. Turn the device sideways to continue; your work is kept." />;
}
