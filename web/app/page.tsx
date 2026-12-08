import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Img from '@/components/Img';
import Reveal from '@/components/Reveal';
import './top.css';

export const metadata: Metadata = {
  title: '第4回 九州高専ハッカソン',
  description: '開発がはじめての高専生のためのハッカソン。2027年3月10日（水）〜11日（木）、中小企業大学校 九州校（福岡市）で開催します。',
};

// ふわっと出る順番の遅れ（0.1秒ずつ）。className に reveal を付けた要素と組で使う
const d = (i: number) => ({ '--d': `${i / 10}s` }) as React.CSSProperties;

const arrow = <path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />;
const bandItems = ['初心者歓迎', '宿泊費無料', 'メンターつき', '参加者募集は12月中に開始予定'];
// 2つの塊はまったく同じ中身にする（CSS側で1つ分ずらして継ぎ目なくつなぐ）
const bandGroup = <div className="band-group">{[...bandItems, ...bandItems].map((t, i) => <span key={i}>{t}</span>)}</div>;

export default function Home() {
  return (
    <>
      <Header home />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap wide hero-grid">
            <div>
              <span className="badge" aria-hidden="true">第4回</span>
              <h1 id="hero-title"><span className="ph">九州高専</span><br /><span className="ph">ハッカソン</span></h1>
              <p className="tagline">はじめてでも、つくれる。</p>
              <p className="lead">プログラミングもチーム開発も、はじめてで大丈夫。九州の高専生が学校や学年をこえてチームを組み、1か月の準備と1泊2日の開発合宿で、自分たちのアプリを作り上げます。</p>
              <div className="when">
                <span className="chip">2027.3.10（水）〜11（木）</span>
                <span className="chip">中小企業大学校 九州校（福岡市）</span>
              </div>
              <div className="entry">
                {/* 申込フォーム（/entry）は今は見た目だけ。受付が始まったら entry-sticker と entry-note を消す */}
                <a className="btn btn-entry" href="/entry"><span className="entry-label">参加を申し込む</span><span className="entry-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24">{arrow}</svg></span><span className="entry-sticker">12月<br />受付開始</span></a>
                <span className="entry-note">受付は12月中に開始予定です</span>
              </div>
            </div>
            <figure className="photo r-wide"><span className="ph-label"><b>第3回の集合写真</b>みんなが笑っている1枚<br />images/hero.jpg</span><Img src="/images/hero.jpg" alt="第3回九州高専ハッカソンの集合写真" /></figure>
          </div>
          <div className="band" aria-label="初心者歓迎、宿泊費無料、メンターつき、参加者募集は12月中に開始予定">
            <div className="band-track" aria-hidden="true">
              {bandGroup}
              {bandGroup}
            </div>
          </div>
        </section>

        <section className="sec" id="about" aria-labelledby="about-title">
          <div className="wrap two about">
            <div>
              <h2 id="about-title" className="reveal"><span className="ph">はじめての一歩を、</span><span className="ph">ここで。</span></h2>
              <p className="reveal">九州高専ハッカソンは、高専生が学校や学年をこえて交流し、チームで開発に挑戦するイベントです。参加者の多くは1〜3年生で、ハッカソンもチーム開発も初めてという人がたくさんいます。</p>
              <div className="theme-box reveal">
                <p className="theme-label">今回のテーマはこれ！</p>
                <p className="theme"><span className="ph">高専生活で</span> <span className="ph theme-key">「あったらいい」</span> <span className="ph">をカタチに</span></p>
              </div>
              <p className="reveal" style={d(1)}>教育、生活、地域、AI、IoT、エンタメなど、身の回りの困りごとから自由にアイデアを出してください。学年で参加を制限することはありません。</p>
              <p className="money reveal"><b>宿泊費は無料</b>、<b>交通費も補助</b>します<br /><span className="money-note">（佐世保・久留米・有明・北九州高専の最寄駅から博多までは実費、そのほかは上限5,000円）</span></p>
            </div>
            <figure className="photo r-photo about-photo reveal"><span className="ph-label"><b>チームで開発している様子</b>PCを囲んで話しているところ<br />images/about.jpg</span><Img src="/images/about.jpg" alt="チームで開発している参加者" /></figure>
          </div>
        </section>

        <section className="sec sky support" aria-labelledby="support-title">
          <div className="wrap">
            <h2 id="support-title" className="reveal" style={d(1)}><span className="ph">初めてでも</span><span className="ph">作りきれるしくみ</span></h2>
            <div className="cards">
              <div className="card box reveal">
                <h3><span className="ph">メンターが</span><span className="ph">そばにいる</span></h3>
                <p>開発経験のある先輩や企業のエンジニアがメンターとしてつきます。答えを教えるのではなく、環境構築やエラーの解決、アイデア整理を一緒に考えます。</p>
              </div>
              <div className="card box reveal" style={d(1)}>
                <h3><span className="ph">1か月前から</span><span className="ph">チームで準備</span></h3>
                <p>チームは開催の約1か月前に発表します。オンラインで顔合わせ、役割分担、アイデア決めを済ませておくので、当日は作ることに集中できます。</p>
              </div>
              <div className="card box reveal" style={d(2)}>
                <h3><span className="ph">自分の手で</span><span className="ph">コードを書く</span></h3>
                <p>GitHubを使ったチーム開発で、実際にプログラムを書く経験を大切にしています。完成度よりも、挑戦した過程を評価します。</p>
                <Img className="deco deco-1" src="/images/decoration-1.png" alt="" width="795" height="723" loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="record" aria-labelledby="record-title">
          <div className="wrap">
            <h2 id="record-title" className="reveal" style={d(2)}>第3回の様子</h2>
            <div className="numbers">
              <div className="num box reveal reveal-pop"><b>24名</b><span>参加した高専生</span></div>
              <div className="num box reveal reveal-pop" style={d(1)}><b>4校</b><span>九州・四国から参加した高専</span></div>
              <div className="num box reveal reveal-pop" style={d(2)}><b>5社</b><span>ご協賛いただいた企業</span></div>
            </div>
            <div className="gallery">
              <figure className="photo reveal"><span className="ph-label"><b>成果発表</b>いちばん見せたい1枚<br />images/gallery-1.jpg</span><Img src="/images/gallery-1.jpg" alt="成果発表の様子" /><span className="tag">成果発表</span></figure>
              <figure className="photo r-photo reveal" style={d(1)}><span className="ph-label"><b>開発中</b>images/gallery-2.jpg</span><Img src="/images/gallery-2.jpg" alt="開発中の様子" /><span className="tag">開発</span></figure>
              <figure className="photo r-photo reveal" style={d(2)}><span className="ph-label"><b>オープニング</b>images/gallery-3.jpg</span><Img src="/images/gallery-3.jpg" alt="オープニングの様子" /><span className="tag">オープニング</span></figure>
            </div>
          </div>
        </section>

        <section className="sec sky" id="flow" aria-labelledby="flow-title">
          <div className="wrap">
            <h2 id="flow-title" className="reveal" style={d(3)}>スケジュール</h2>
            <ol className="steps">
              <li className="box reveal"><b>12月</b><span>参加者募集スタート。申込方法はこのサイトでお知らせします。</span></li>
              <li className="box reveal" style={d(1)}><b>1月</b><span>申込締切のあと、チームを発表。Discordで顔合わせが始まります。</span></li>
              <li className="box reveal" style={d(2)}><b>2月</b><span>オンラインでキックオフ。メンターと相談しながら事前開発を進めます。</span></li>
              <li className="box reveal" style={d(3)}><b>3月10日〜11日</b><span>会場に集まって開発合宿。2日目に成果を発表します。</span></li>
            </ol>
            <p className="note reveal">当日の詳しいタイムテーブルは、決まり次第このサイトでお知らせします。</p>
          </div>
        </section>

        <section className="sec sponsor" id="sponsor" aria-labelledby="sponsor-title">
          <div className="wrap two top-align">
            <div>
              <h2 id="sponsor-title" className="reveal" style={d(4)}><span className="ph">協賛企業の</span><span className="ph">皆さまへ</span></h2>
              <p className="reveal" style={d(3)}>本イベントは、企業の皆さまからのご協賛を主な財源として、参加学生の宿泊費・交通費を補助しています。お金の理由で参加をあきらめる学生を出さないために、ご支援をお願いしております。</p>
              <ul className="reveal">
                <li>就職を考える前の段階の高専生と、早くから接点を持てます</li>
                <li>社員の方にメンターとして学生の開発を支えていただけます</li>
                <li>九州の高専生の育成と、地域の技術者の裾野づくりにつながります</li>
              </ul>
              <a className="btn btn-contact" href="/contact">問い合わせる<span className="btn-arrow" aria-hidden="true"><svg viewBox="0 0 24 24">{arrow}</svg></span></a>
              <p className="mail reveal" style={d(4)}>hakkason4th@gmail.com</p>
            </div>
            <div className="recruit-col">
              <div className="recruit box reveal reveal-pop">
                <h3><span className="ph">協賛企業を</span><span className="ph">募集しています</span></h3>
                <p>ご協賛いただいた企業様は、このページでロゴとともにご紹介します。協賛プランは5万円から、賞品や開発ツールなどの現物でのご協賛も歓迎しています。</p>
                {/* 協賛企業が決まったら、ここにロゴを並べる */}
              </div>
              <Img className="deco deco-2 reveal reveal-pop" src="/images/decoration-2.png" alt="" width="800" height="800" loading="lazy" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Reveal />
    </>
  );
}
