import { validate } from '@/lib/forms';

// POST /api/entry・/api/contact：内容をチェックして、GAS（スプレッドシート保存＋Gmail通知）に渡す
// shortcut: 同じ人からの連続送信は止めていない。いたずらが続いたら Cloudflare Turnstile などを足す
export async function POST(req: Request, { params }: { params: Promise<{ form: string }> }) {
  const fd = await req.formData().catch(() => null);
  if (!fd) return Response.json({ error: '送信内容を読み取れませんでした。' }, { status: 400 });
  // 人には見えない欄（FormCard.tsx）に入力があるのは機械による送信。成功したふりをして捨てる
  if (fd.get('website')) return Response.json({ ok: true });

  const r = validate((await params).form, fd);
  if ('error' in r) return Response.json({ error: r.error }, { status: 400 });

  const { GAS_URL, GAS_SECRET } = process.env;
  if (!GAS_URL || !GAS_SECRET) {
    console.error('環境変数 GAS_URL / GAS_SECRET が設定されていません');
    return Response.json({ error: failed }, { status: 500 });
  }
  try {
    const res = await fetch(GAS_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ secret: GAS_SECRET, ...r }),
      signal: AbortSignal.timeout(20000),
    });
    const out = await res.json();
    if (!out.ok) throw new Error(`GAS: ${out.error}`);
  } catch (e) {
    console.error('GAS への送信に失敗しました', e);
    return Response.json({ error: failed }, { status: 502 });
  }
  return Response.json({ ok: true });
}

const failed = '送信できませんでした。時間をおいてもう一度試すか、hakkason4th@gmail.com までメールでご連絡ください。';
