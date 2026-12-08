import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FormCard from '@/components/FormCard';
import '../form.css';

export const metadata: Metadata = {
  title: 'お問い合わせ | 第4回 九州高専ハッカソン',
  description: '第4回 九州高専ハッカソンへの協賛・メンター参加・取材などのお問い合わせはこちらから。',
};

export default function Contact() {
  return (
    <>
      <Header />

      <main>
        <section className="page-head" aria-labelledby="page-title">
          <div className="wrap">
            <a className="back" href="/#sponsor">← トップページに戻る</a>
            <h1 id="page-title">お問い合わせ</h1>
            <p>協賛、メンターとしてのご参加、取材などのご相談を受け付けています。内容を確認のうえ、運営から3営業日以内にメールでご連絡します。</p>
          </div>
        </section>

        <section className="form-sec">
          <div className="wrap">
            <FormCard thanks={<>
              <h2>送信しました</h2>
              <p>お問い合わせありがとうございます。<br />運営から3営業日以内にメールでご連絡します。</p>
              <a className="btn" href="/">トップページに戻る</a>
            </>}>
              <fieldset>
                <legend>お問い合わせの種類<span className="req">必須</span></legend>
                <div className="kinds">
                  <label className="kind"><input type="radio" name="kind" value="協賛について" defaultChecked /><span>協賛について</span></label>
                  <label className="kind"><input type="radio" name="kind" value="メンターとしての参加" /><span>メンターとしての参加</span></label>
                  <label className="kind"><input type="radio" name="kind" value="取材・メディア" /><span>取材・メディア</span></label>
                  <label className="kind"><input type="radio" name="kind" value="その他" /><span>その他</span></label>
                </div>
              </fieldset>

              <div className="field">
                <label htmlFor="name">お名前<span className="req">必須</span></label>
                <input id="name" name="name" type="text" autoComplete="name" placeholder="例）高専 太郎" />
              </div>

              <div className="field">
                <label htmlFor="org">会社名・団体名<span className="req">必須</span></label>
                <input id="org" name="org" type="text" autoComplete="organization" placeholder="例）株式会社〇〇 人事部" />
              </div>

              <div className="field">
                <label htmlFor="email">メールアドレス<span className="req">必須</span></label>
                <input id="email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="例）taro@example.com" />
              </div>

              <div className="field">
                <label htmlFor="message">お問い合わせ内容<span className="req">必須</span></label>
                <textarea id="message" name="message" placeholder="例）協賛プランの資料をいただきたいです。" />
              </div>

              <p className="agree">いただいた情報は、お問い合わせへの回答のためだけに使います。</p>

              <div className="submit">
                <button className="btn" type="submit">送信する</button>
              </div>
            </FormCard>

            <p className="mail-alt">メールでのお問い合わせ：<a href="mailto:hakkason4th@gmail.com">hakkason4th@gmail.com</a></p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
