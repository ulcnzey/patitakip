import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PetCard from "../components/PetCard";
import PetForm from "../components/PetForm";
import StatsBar from "../components/StatsBar";
import { INITIAL_RECORDS } from "../interfaces/petRecord";

const STORAGE_KEY = "patitakip_records";

export default function HomePage() {
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_RECORDS;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [filterStatus, setFilterStatus] = useState("Tümü");
  const [speciesFilter, setSpeciesFilter] = useState("Tümü");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2600);
  };

  const handleOpenAdd = () => {
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleSave = (formData) => {
    if (editingRecord) {
      setRecords((prev) =>
        prev.map((item) =>
          item.id === editingRecord.id ? { ...item, ...formData } : item
        )
      );
      showToast("Kayıt güncellendi");
    } else {
      const newRecord = { ...formData, id: Date.now() };
      setRecords((prev) => [newRecord, ...prev]);
      showToast("Yeni kayıt oluşturuldu");
    }
    setIsModalOpen(false);
    setEditingRecord(null);
  };

  const handleDelete = (id) => {
    setRecords((prev) => prev.filter((item) => item.id !== id));
    showToast("Kayıt silindi");
  };

  const handleToggleStatus = (id) => {
    setRecords((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Tamamlandı" ? "Planlandı" : "Tamamlandı",
            }
          : item
      )
    );
    showToast("Durum güncellendi");
  };

  const filteredRecords = records.filter((item) => {
    const matchesStatus =
      filterStatus === "Tümü" || item.status === filterStatus;
    const matchesSpecies =
      speciesFilter === "Tümü" || item.species === speciesFilter;
    const matchesSearch =
      item.petName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.recordType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSpecies && matchesSearch;
  });

  return (
    <div className="app-shell">
      <Navbar totalCount={records.length} onOpenAdd={handleOpenAdd} />

      <main className="container">
        <StatsBar records={records} />

        <div className="toolbar">
          <div className="filter-group">
            <div className="filter-tabs">
              {["Tümü", "Planlandı", "Tamamlandı"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`tab-btn ${filterStatus === tab ? "active" : ""}`}
                  onClick={() => setFilterStatus(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <select
              className="species-select"
              value={speciesFilter}
              onChange={(e) => setSpeciesFilter(e.target.value)}
            >
              <option value="Tümü">Tüm Türler</option>
              <option value="Kedi">Kedi</option>
              <option value="Köpek">Köpek</option>
              <option value="Kuş">Kuş</option>
              <option value="Diğer">Diğer</option>
            </select>
          </div>

          <div className="search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              placeholder="Dost adı veya işlem ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="empty-state">
            <p>Seçili filtrelere uygun kayıt bulunamadı.</p>
            <button type="button" className="btn-secondary" onClick={handleOpenAdd}>
              + İlk Kaydı Ekle
            </button>
          </div>
        ) : (
          <div className="cards-grid">
            {filteredRecords.map((record) => (
              <PetCard
                key={record.id}
                record={record}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggleStatus={handleToggleStatus}
              />
            ))}
          </div>
        )}
      </main>

      <PetForm
        isOpen={isModalOpen}
        onSave={handleSave}
        editingRecord={editingRecord}
        onClose={() => {
          setIsModalOpen(false);
          setEditingRecord(null);
        }}
      />

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}