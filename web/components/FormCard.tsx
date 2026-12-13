'use client';
import { useEffect, useRef, useState } from 'react';

// 入力内容を /api/entry・/api/contact に送り、受け付けられたら送信後の画面に切り替える
export default function FormCard({ type, children, thanks }: { type: 'entry' | 'contact'; children: React.ReactNode; thanks: React.ReactNode }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state === 'sent') ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'sending') return; // 二重送信を防ぐ
    setState('sending');
    setError('');
    try {
      const res = await fetch(`/api/${type}`, { method: 'POST', body: new FormData(e.currentTarget) });
      const out = await res.json().catch(() => ({}));
      if (res.ok) return setState('sent');
      setError(out.error || offline);
    } catch {
      setError(offline);
    }
    setState('idle');
  }

  return (
    <div className={state === 'sent' ? 'form-card is-sent' : 'form-card'} ref={ref}>
      <form onSubmit={onSubmit} aria-busy={state === 'sending'}>
        {/* 人には見えない欄。機械が全部の欄を埋めて送ってきたら、サーバー側で捨てる */}
        <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {children}
        {state === 'sending' && <p className="form-msg" role="status">送信しています…</p>}
        {error && <p className="form-msg is-error" role="alert">{error}</p>}
      </form>
      <div className="thanks" role="status">{thanks}</div>
    </div>
  );
}

const offline = '送信できませんでした。通信状況を確認して、もう一度お試しください。';
