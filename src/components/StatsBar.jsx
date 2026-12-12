export default function StatsBar({ records }) {
  const total = records.length;
  const planned = records.filter((r) => r.status === "Planlandı").length;
  const completed = records.filter((r) => r.status === "Tamamlandı").length;
  const uniquePets = new Set(
    records.map((r) => r.petName.trim().toLowerCase()).filter(Boolean)
  ).size;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="stats-wrapper">
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Kayıtlı Dost</span>
          <strong className="stat-value">{uniquePets}</strong>
          <span className="stat-sub">Aktif profil</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Toplam İşlem</span>
          <strong className="stat-value">{total}</strong>
          <span className="stat-sub">Tüm sağlık geçmişi</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Bekleyen / Planlı</span>
          <strong className="stat-value accent-amber">{planned}</strong>
          <span className="stat-sub">Yaklaşan randevular</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Tamamlanma Oranı</span>
          <strong className="stat-value accent-emerald">%{rate}</strong>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${rate}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}