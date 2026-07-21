import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <main className="page">
      <div className="page-inner">
        <header className="page-header">
          <span className="eyebrow">ön değerlendirme aracı</span>
          <h1>
            Belirtilerinizi anlatın,
            <br />
            <em>birlikte anlam çıkaralım.</em>
          </h1>
          <svg
            className="pulse-line"
            viewBox="0 0 600 60"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 30 H180 L200 30 L215 8 L232 52 L248 18 L262 30 H420 L438 30 L452 14 L468 46 L482 22 L496 30 H600"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
              className="pulse-path"
            />
          </svg>
          <p className="page-sub">
            Bu araç bir doktorun yerini tutmaz; belirtilerinizi düzenleyip olası yönleri
            göstererek doğru adımı atmanıza yardımcı olur.
          </p>
        </header>

        <ChatBot />

        <footer className="page-footer">
          <p>
            Sonuçlar istatistiksel bir modelden üretilir ve kesin tanı niteliği taşımaz.
            Acil durumlarda 112&apos;yi arayın.
          </p>
        </footer>
      </div>
    </main>
  );
}
