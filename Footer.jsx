export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="container footer-inner">
        <a className="logo footer-logo" href="#home">
          <span className="logo-mark" aria-hidden="true">к.</span>
          <span>кадр</span>
        </a>
        <p className="footer-note">Хорошие истории — правильное настроение.</p>
        <div className="footer-contacts">
          <a href="mailto:hello@kadr.movie">hello@kadr.movie</a>
          <a href="https://t.me/" target="_blank" rel="noreferrer">Telegram ↗</a>
        </div>
        <span className="copyright">© 2025 Кадр</span>
      </div>
    </footer>
  );
}
