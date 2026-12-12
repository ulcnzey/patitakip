export default function Navbar({ totalCount, onOpenAdd }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <div className="brand-mark">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-6-4.35-9-8.5C.5 9 2.5 4.5 7 4.5c2.2 0 4 1.2 5 3 1-1.8 2.8-3 5-3 4.5 0 6.5 4.5 4 8-3 4.15-9 8.5-9 8.5z" />
            </svg>
          </div>
          <div>
            <h1>PatiTakip</h1>
            <p>Dijital Evcil Hayvan Sağlık Pasaportu</p>
          </div>
        </div>

        <div className="nav-actions">
          <span className="nav-pill">{totalCount} Aktif Kayıt</span>
          <button type="button" className="btn-primary" onClick={onOpenAdd}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Yeni Kayıt
          </button>
        </div>
      </div>
    </header>
  );
}