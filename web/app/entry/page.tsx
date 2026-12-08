import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FormCard from '@/components/FormCard';
import '../form.css';

export const metadata: Metadata = {
  title: '参加申し込み | 第4回 九州高専ハッカソン',
  description: '第4回 九州高専ハッカソン（2027年3月10日〜11日・福岡市）の参加申し込みフォームです。',
};

const interests = [
  ['アプリ', 'スマホアプリ'], ['Web', 'Webサイト'], ['ゲーム', 'ゲーム'],
  ['AI', 'AI'], ['IoT', 'IoT・電子工作'], ['デザイン', 'デザイン'],
];

export default function Entry() {
  return (
    <>
      <Header />

      <main>
        <section className="page-head" aria-labelledby="page-title">
          <div className="wrap">
            <a className="back" href="/">← トップページに戻る</a>
            <h1 id="page-title">参加申し込み</h1>
            <p>プログラミングがはじめての人も大歓迎です。チームは申し込み内容をもとに運営が決めて、1月にお知らせします。</p>
            <div className="event-info">
              <span>2027.3.10（水）〜11（木）</span>
              <span>中小企業大学校 九州校（福岡市）</span>
              <span>宿泊費無料</span>
            </div>
          </div>
        </section>

        <section className="form-sec">
          <div className="wrap">
            <FormCard thanks={<>
              <h2>申し込みを受け付けました</h2>
              <p>申し込みありがとうございます！<br />チームは1月に、入力したメールアドレスにお知らせします。</p>
              <a className="btn" href="/">トップページに戻る</a>
            </>}>
              <div className="row">
                <div className="field">
                  <label htmlFor="name">お名前<span className="req">必須</span></label>
                  <input id="name" name="name" type="text" autoComplete="name" placeholder="例）高専 太郎" />
                </div>
                <div className="field">
                  <label htmlFor="kana">ふりがな<span className="req">必須</span></label>
                  <input id="kana" name="kana" type="text" placeholder="例）こうせん たろう" />
                </div>
              </div>

              <div className="row">
                <div className="field">
                  <label htmlFor="school">学校名<span className="req">必須</span></label>
                  <input id="school" name="school" type="text" placeholder="例）佐世保工業高等専門学校" />
                </div>
                <div className="field">
                  <label htmlFor="dept">学科・コース<span className="req">必須</span></label>
                  <input id="dept" name="dept" type="text" placeholder="例）電子制御工学科" />
                </div>
              </div>

              <div className="field">
                <label htmlFor="grade">学年<span className="req">必須</span></label>
                <select id="grade" name="grade" defaultValue="">
                  <option value="" disabled>選んでください</option>
                  {['1年', '2年', '3年', '4年', '5年', '専攻科1年', '専攻科2年'].map((g) => <option key={g}>{g}</option>)}
                </select>
              </div>

              <div className="field">
                <label htmlFor="email">メールアドレス<span className="req">必須</span></label>
                <p className="hint">チーム発表などの連絡に使います。学校のアドレスでも大丈夫です。</p>
                <input id="email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="例）taro@example.com" />
              </div>

              <fieldset>
                <legend>プログラミングの経験<span className="req">必須</span></legend>
                <div className="kinds">
                  <label className="kind"><input type="radio" name="exp" value="はじめて" defaultChecked /><span>ほとんどはじめて</span></label>
                  <label className="kind"><input type="radio" name="exp" value="授業で少し" /><span>授業で少しやった</span></label>
                  <label className="kind"><input type="radio" name="exp" value="自分で作った" /><span>自分で何か作ったことがある</span></label>
                  <label className="kind"><input type="radio" name="exp" value="ハッカソン経験" /><span>ハッカソンに出たことがある</span></label>
                </div>
              </fieldset>

              <fieldset>
                <legend>やってみたいこと<span className="opt">いくつでも</span></legend>
                <p className="hint">チーム分けの参考にします。決まっていなくても大丈夫です。</p>
                <div className="kinds three">
                  {interests.map(([value, label]) => (
                    <label className="kind" key={value}><input type="checkbox" name="interest" value={value} /><span>{label}</span></label>
                  ))}
                </div>
              </fieldset>

              <div className="field">
                <label htmlFor="message">作ってみたいもの・意気込み<span className="opt">任意</span></label>
                <textarea id="message" name="message" placeholder="例）寮生活で使える、洗濯機の空き状況がわかるアプリを作ってみたい！" />
              </div>

              <div className="field">
                <label htmlFor="allergy">食物アレルギー・配慮してほしいこと<span className="opt">任意</span></label>
                <input id="allergy" name="allergy" type="text" placeholder="例）えびアレルギーがあります" />
              </div>

              <label className="consent"><input type="checkbox" name="consent" /><span>参加することについて、保護者の同意をもらっています<span className="req">必須</span></span></label>

              <div className="submit">
                <button className="btn" type="submit">申し込む</button>
              </div>
            </FormCard>

            <p className="mail-alt">わからないことがあれば：<a href="mailto:hakkason4th@gmail.com">hakkason4th@gmail.com</a></p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
