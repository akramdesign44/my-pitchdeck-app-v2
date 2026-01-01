export default function Sidebar({
  slides,
  activeId,
  onSelect,
  onAdd,
  onDelete,
}) {
  return (
    <aside className="sidebar">
      <h3>Slides</h3>

      <div className="slides-list">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide-item ${slide.id === activeId ? "active" : ""
              }`}
            style={{
              transition: "all 0.2s ease"
            }}
          >
            {/* SLIDE BUTTON */}
            <button
              className="slide-btn"
              onClick={() => onSelect(slide.id)}
              style={{ padding: '12px', width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              {index + 1}. {slide.type}
            </button>

            {/* DELETE ICON (NOT FOR COVER) */}
            {slide.type !== "cover" && (
              <button
                className="delete-slide"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(slide.id);
                }}
              >
                🗑️
              </button>
            )}
          </div>
        ))}
      </div>

      {/* ADD SLIDE */}
      <button className="add-slide gradient" onClick={onAdd}>
        + Add Slide
      </button>
    </aside >
  );
}
