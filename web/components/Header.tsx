// ページ間のリンクは <a> のまま（Link にすると、前のページのCSSが残って見た目が崩れる）
export default function Header({ home = false }: { home?: boolean }) {
  const base = home ? '' : '/';
  return (
    <header className="top">
      <div className="wrap wide">
        <a className="logo" href={home ? '#' : '/'}>九州高専ハッカソン</a>
        <nav aria-label={home ? 'ページ内リンク' : 'サイト内リンク'}>
          <a href={`${base}#about`}>ハッカソンについて</a>
          <a href={`${base}#record`}>第3回の様子</a>
          <a href={`${base}#flow`}>スケジュール</a>
          <a href={`${base}#sponsor`}>協賛企業の皆さまへ</a>
        </nav>
      </div>
    </header>
  );
}
