// 申し込み・問い合わせフォームの項目。name は各 page.tsx の入力欄の name とそろえる。
// 並び順がそのままスプレッドシートの列と通知メールの順になる（列を足すときは表の1行目の見出しも足す）
type Field = { name: string; label: string; required?: boolean; email?: boolean; max?: number };

export const FORMS: Record<string, { sheet: string; title: string; fields: Field[] }> = {
  entry: {
    sheet: '申し込み',
    title: '参加申し込み',
    fields: [
      { name: 'name', label: 'お名前', required: true },
      { name: 'kana', label: 'ふりがな', required: true },
      { name: 'school', label: '学校名', required: true },
      { name: 'dept', label: '学科・コース', required: true },
      { name: 'grade', label: '学年', required: true },
      { name: 'email', label: 'メールアドレス', required: true, email: true },
      { name: 'exp', label: 'プログラミングの経験', required: true },
      { name: 'interest', label: 'やってみたいこと' },
      { name: 'message', label: '作ってみたいもの・意気込み', max: 2000 },
      { name: 'allergy', label: '食物アレルギー・配慮してほしいこと' },
      { name: 'consent', label: '保護者の同意', required: true },
    ],
  },
  contact: {
    sheet: '問い合わせ',
    title: 'お問い合わせ',
    fields: [
      { name: 'kind', label: 'お問い合わせの種類', required: true },
      { name: 'name', label: 'お名前', required: true },
      { name: 'org', label: '会社名・団体名', required: true },
      { name: 'email', label: 'メールアドレス', required: true, email: true },
      { name: 'message', label: 'お問い合わせ内容', required: true, max: 2000 },
    ],
  },
};

// 送られてきた内容をチェックして、[見出し, 値] の並びにする。ブラウザ側のチェックは飛ばせるので、ここが本当の関門
export function validate(type: string, fd: FormData) {
  const form = Object.hasOwn(FORMS, type) ? FORMS[type] : undefined;
  if (!form) return { error: 'フォームが見つかりません。' };
  const rows: [string, string][] = [];
  for (const f of form.fields) {
    // 複数選べる欄（やってみたいこと）は「、」でつなぐ
    const value = fd.getAll(f.name).map((v) => (typeof v === 'string' ? v.trim() : '')).filter(Boolean).join('、');
    if (f.required && !value) return { error: `「${f.label}」を入力してください。` };
    const max = f.max ?? 200;
    if (value.length > max) return { error: `「${f.label}」が長すぎます。${max}文字以内にしてください。` };
    if (f.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return { error: 'メールアドレスの形式を確認してください。' };
    rows.push([f.label, f.name === 'consent' ? '同意済み' : value]);
  }
  const get = (name: string) => rows[form.fields.findIndex((f) => f.name === name)][1];
  return {
    sheet: form.sheet,
    rows,
    replyTo: get('email'),
    subject: `【${form.title}】${get('name').replace(/\s+/g, ' ')} 様`, // 改行を消す（件名に別のヘッダーを混ぜられないように）
  };
}
