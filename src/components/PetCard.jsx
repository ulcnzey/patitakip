import { useState } from "react";

function getDateBadge(dateStr, status) {
  if (!dateStr || status === "Tamamlandı") return null;
  const today = new Date().toISOString().split("T")[0];
  if (dateStr < today) return { text: "Gecikti", cls: "date-overdue" };
  if (dateStr === today) return { text: "Bugün", cls: "date-today" };
  return { text: "Yaklaşıyor", cls: "date-upcoming" };
}

export default function PetCard({ record, onEdit, onDelete, onToggleStatus }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const isCompleted = record.status === "Tamamlandı";
  const dateBadge = getDateBadge(record.date, record.status);
  const initials = record.petName ? record.petName.charAt(0).toUpperCase() : "P";

  return (
    <article className={`pet-card ${isCompleted ? "card-done" : ""}`}>
      <div className="card-top">
        <div className="pet-identity">
          <div className="pet-avatar">{initials}</div>
          <div>
            <div className="pet-title-row">
              <h3>{record.petName}</h3>
              <span className="species-tag">{record.species}</span>
            </div>
            <span className="record-type-sub">{record.recordType}</span>
          </div>
        </div>

        <button
          type="button"
          className={`status-badge ${isCompleted ? "done" : "planned"}`}
          onClick={() => onToggleStatus(record.id)}
          title="Durumu değiştirmek için tıkla"
        >
          <span className="status-dot" />
          {record.status}
        </button>
      </div>

      <div className="card-meta">
        <span className="meta-chip">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          {record.date}
        </span>

        {record.weight && (
          <span className="meta-chip">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4l2.5 2.5" />
            </svg>
            {record.weight} kg
          </span>
        )}

        {dateBadge && (
          <span className={`date-pill ${dateBadge.cls}`}>{dateBadge.text}</span>
        )}
      </div>

      {record.notes && <p className="card-notes">{record.notes}</p>}

      <div className="card-actions">
        {confirmDelete ? (
          <>
            <button
              type="button"
              className="btn-danger-solid"
              onClick={() => onDelete(record.id)}
            >
              Onayla ve Sil
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setConfirmDelete(false)}
            >
              İptal
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onEdit(record)}
            >
              Düzenle
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={() => setConfirmDelete(true)}
            >
              Sil
            </button>
          </>
        )}
      </div>
    </article>
  );
}