'use client';
import { useEffect } from 'react';

// 動き：画面に入った .reveal に .is-in を付けるだけ（動きそのものはCSS）
// .reveal / .reveal-pop と遅れ（--d）は page.tsx の各要素に直接書いてある
export default function Reveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('reveal-ready'); // layout.tsx の3秒の保険を止める
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        el.classList.add('is-in');
        setTimeout(() => { el.classList.remove('reveal', 'reveal-pop', 'is-in'); el.style.removeProperty('--d'); }, 1400);
        if (el.classList.contains('num')) countUp(el.querySelector('b'), reduce);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

// 数字のカウントアップ（「24名」→ 0名から24名まで）
function countUp(el: HTMLElement | null, reduce: boolean) {
  if (!el || reduce) return;
  const m = el.textContent?.match(/^(\d+)(.*)$/);
  if (!m) return;
  const end = +m[1], unit = m[2], dur = 1000;
  let start: number | null = null;
  function step(t: number) {
    if (start === null) start = t;
    const p = Math.min((t - start) / dur, 1);
    el!.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + unit;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
