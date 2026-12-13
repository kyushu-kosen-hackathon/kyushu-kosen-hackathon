// 実行：web フォルダで npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate } from './forms.ts';

const fd = (entries: [string, string][]) => {
  const f = new FormData();
  for (const [k, v] of entries) f.append(k, v);
  return f;
};
const contact: [string, string][] = [['kind', '協賛について'], ['name', ' 高専 太郎 '], ['org', '株式会社〇〇'], ['email', 'taro@example.com'], ['message', '資料をください']];

test('正しい問い合わせは、見出しと値の並びになる', () => {
  const r = validate('contact', fd(contact));
  assert.ok(!('error' in r));
  assert.deepEqual(r.rows[1], ['お名前', '高専 太郎']);
  assert.equal(r.replyTo, 'taro@example.com');
  assert.equal(r.subject, '【お問い合わせ】高専 太郎 様');
});

test('必須の欄が空ならエラー', () => {
  const r = validate('contact', fd(contact.filter(([k]) => k !== 'org')));
  assert.deepEqual(r, { error: '「会社名・団体名」を入力してください。' });
});

test('メールアドレスの形式・長さ・知らないフォームをはじく', () => {
  assert.ok('error' in validate('contact', fd(contact.map(([k, v]) => [k, k === 'email' ? 'taro@' : v]))));
  assert.ok('error' in validate('contact', fd(contact.map(([k, v]) => [k, k === 'name' ? 'あ'.repeat(201) : v]))));
  assert.ok('error' in validate('toString', fd(contact)));
});

test('件名に改行を混ぜられない', () => {
  const r = validate('contact', fd(contact.map(([k, v]) => [k, k === 'name' ? '太郎\nBcc: x@example.com' : v])));
  assert.ok(!('error' in r) && !r.subject.includes('\n'));
});

test('申し込み：複数選択は「、」でつなぎ、同意は「同意済み」になる', () => {
  const r = validate('entry', fd([
    ['name', '高専 太郎'], ['kana', 'こうせん たろう'], ['school', '佐世保高専'], ['dept', '電子制御'], ['grade', '1年'],
    ['email', 'taro@example.com'], ['exp', 'はじめて'], ['interest', 'AI'], ['interest', 'ゲーム'], ['consent', 'on'],
  ]));
  assert.ok(!('error' in r));
  assert.deepEqual(r.rows.find(([l]) => l === 'やってみたいこと'), ['やってみたいこと', 'AI、ゲーム']);
  assert.deepEqual(r.rows.at(-1), ['保護者の同意', '同意済み']);
});
