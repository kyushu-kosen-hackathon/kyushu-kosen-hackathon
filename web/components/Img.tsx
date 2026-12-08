'use client';
import { useEffect, useRef, useState } from 'react';

// 画像が無ければ消す（元の onerror="this.remove()" と同じ）。写真枠には代わりに説明が見える
export default function Img(props: React.ComponentProps<'img'>) {
  const ref = useRef<HTMLImageElement>(null);
  const [gone, setGone] = useState(false);
  // React が動き出す前に読み込みに失敗していた場合
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setGone(true);
  }, []);
  if (gone) return null;
  return <img {...props} ref={ref} onError={() => setGone(true)} />;
}
