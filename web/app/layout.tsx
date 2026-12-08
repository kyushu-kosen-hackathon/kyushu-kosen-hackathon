import type { Metadata } from 'next';
import './common.css';

export const metadata: Metadata = {
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // html の .js はブラウザで後から付くので、ずれの警告を出さない
    <html lang="ja" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@500;700;900&display=swap" rel="stylesheet" />
        {/* 動き用：画面が出る前に .js を付ける（後から付けると最初の表示がちらつく）。
            3秒たっても Reveal.tsx が動いていなければ（JSの読み込み失敗など）.js を外して全部見せる */}
        <script dangerouslySetInnerHTML={{ __html: "if('IntersectionObserver' in window){var h=document.documentElement;h.classList.add('js');setTimeout(function(){if(!h.classList.contains('reveal-ready'))h.classList.remove('js')},3000)}" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
