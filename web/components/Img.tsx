import { existsSync } from 'node:fs';
import { join } from 'node:path';

// public/ に画像が無ければ <img> を出さない（写真枠には代わりに説明が見える）。確認はビルド時なので、ブラウザで一瞬も崩れない
// shortcut: ファイルはあるが表示できない画像（HEICを .jpg に改名など）は消せない。README の「写真の入れ方」で目視確認を案内している
export default function Img(props: React.ComponentProps<'img'>) {
  if (!existsSync(join(process.cwd(), 'public', String(props.src)))) return null;
  return <img {...props} />;
}
