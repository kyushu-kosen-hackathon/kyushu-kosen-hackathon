'use client';
import { useEffect, useRef, useState } from 'react';

// 見た目だけの見本。送信機能はまだ無い（送信ボタンを押すと送信後の画面を表示するだけ）
export default function FormCard({ children, thanks }: { children: React.ReactNode; thanks: React.ReactNode }) {
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (sent) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [sent]);
  return (
    <div className={sent ? 'form-card is-sent' : 'form-card'} id="card" ref={ref}>
      <form id="contact-form" noValidate onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        {children}
      </form>
      <div className="thanks" role="status">{thanks}</div>
    </div>
  );
}
