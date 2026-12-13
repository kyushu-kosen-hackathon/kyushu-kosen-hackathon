// 申し込み・問い合わせを受け取り、スプレッドシートに1行足して、Gmailで運営に通知する。
// このファイルは Next.js では使わない。スプレッドシートの「拡張機能」→「Apps Script」に貼り付けて使う（手順は README）。
// 項目（列）は Next.js 側の lib/forms.ts で決まる。ここは届いた項目をそのまま並べるだけ。

const NOTIFY_TO = 'hakkason4th@gmail.com';

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: 'bad request' });
  }
  // 合言葉はスクリプト プロパティの SECRET（Vercel の GAS_SECRET と同じ値）
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (!secret || body.secret !== secret) return reply({ ok: false, error: 'forbidden' });

  const book = SpreadsheetApp.getActiveSpreadsheet();
  const lock = LockService.getScriptLock();
  lock.waitLock(20000); // 同時に届いても行が重ならないように1件ずつ書く
  try {
    const sheet = book.getSheetByName(body.sheet) || book.insertSheet(body.sheet);
    if (sheet.getLastRow() === 0) sheet.appendRow(['受付日時'].concat(body.rows.map(function (r) { return r[0]; })));
    // 先頭の ' は「文字としてそのまま入れる」印（= で始まる入力が数式として動く、3/10 が日付に変わる、を防ぐ）
    sheet.appendRow([new Date()].concat(body.rows.map(function (r) { return "'" + r[1]; })));
  } finally {
    lock.releaseLock();
  }

  // 表に保存できた時点で受付は成功。通知メールが送れなくても（1日の送信上限など）受付内容は失わない
  try {
    MailApp.sendEmail({
      to: NOTIFY_TO,
      replyTo: body.replyTo,
      subject: body.subject,
      body: body.rows.map(function (r) { return '■ ' + r[0] + '\n' + (r[1] || '（なし）'); }).join('\n\n')
        + '\n\n――\n一覧：' + book.getUrl() + '\nこのメールに返信すると、送ってくれた人に届きます。',
    });
  } catch (err) {
    console.error('通知メールを送れませんでした', err);
  }
  return reply({ ok: true });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
