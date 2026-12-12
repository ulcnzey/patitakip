import { useEffect, useState } from "react";
import { RECORD_TYPES, SPECIES_OPTIONS } from "../interfaces/petRecord";

const EMPTY_FORM = {
  petName: "",
  species: "Kedi",
  recordType: "Aşı Takibi",
  date: "",
  weight: "",
  status: "Planlandı",
  notes: "",
};

export default function PetForm({ isOpen, onSave, editingRecord, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingRecord) {
      setForm({
        petName: editingRecord.petName || "",
        species: editingRecord.species || "Kedi",
        recordType: editingRecord.recordType || "Aşı Takibi",
        date: editingRecord.date || "",
        weight: editingRecord.weight || "",
        status: editingRecord.status || "Planlandı",
        notes: editingRecord.notes || "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingRecord, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.petName.trim() || !form.date) return;
    onSave(form);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{editingRecord ? "Sağlık Kaydını Düzenle" : "Yeni Sağlık Kaydı"}</h2>
            <p>Evcil dostunun aşı, muayene veya bakım bilgilerini gir.</p>
          </div>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Kapat">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form className="pet-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              <span>Dostunun Adı *</span>
              <input
                type="text"
                name="petName"
                placeholder="Örn: Pamuk"
                value={form.petName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span>Tür</span>
              <select name="species" value={form.species} onChange={handleChange}>
                {SPECIES_OPTIONS.map((sp) => (
                  <option key={sp} value={sp}>
                    {sp}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>İşlem Türü</span>
              <select name="recordType" value={form.recordType} onChange={handleChange}>
                {RECORD_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Tarih *</span>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span>Kilo (kg)</span>
              <input
                type="number"
                step="0.01"
                min="0"
                name="weight"
                placeholder="Örn: 4.2"
                value={form.weight}
                onChange={handleChange}
              />
            </label>

            <label>
              <span>Durum</span>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="Planlandı">Planlandı</option>
                <option value="Tamamlandı">Tamamlandı</option>
              </select>
            </label>
          </div>

          <label>
            <span>Veteriner / Bakım Notu</span>
            <textarea
              name="notes"
              rows="3"
              placeholder="Örn: Yıllık karma aşı tekrarı ve genel kontrol..."
              value={form.notes}
              onChange={handleChange}
            />
          </label>

          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Vazgeç
            </button>
            <button type="submit" className="btn-primary">
              {editingRecord ? "Değişiklikleri Kaydet" : "Kaydı Oluştur"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}