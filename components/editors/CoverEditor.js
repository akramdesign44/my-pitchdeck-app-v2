import { useEffect, useRef } from "react";

export default function CoverEditor({ data, onChange, focusField, onFocusConsumed }) {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    if (focusField === "title" && titleRef.current) {
      titleRef.current.focus();
      onFocusConsumed();
    }
    if (focusField === "subtitle" && subtitleRef.current) {
      subtitleRef.current.focus();
      onFocusConsumed();
    }
  }, [focusField, onFocusConsumed]);

  return (
    <div className="editor">
      <h3 className="editor-title">Cover slide</h3>

      <div className="editor-section">
        <label style={{ fontSize: 13, fontWeight: 600, color: "#888", marginBottom: -8 }}>LOGO</label>

        {!data.logo ? (
          <div className="input-card" style={{ justifyContent: "center", cursor: "pointer", border: "2px dashed #e0e0e0", background: "#fdfdfd" }} onClick={() => document.getElementById("logo-upload").click()}>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#888" }}>+ Upload Logo</span>
            <input
              id="logo-upload"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (ev) => onChange({ ...data, logo: ev.target.result, logoSize: 150 });
                  reader.readAsDataURL(file);
                }
              }}
            />
          </div>
        ) : (
          <div className="input-card" style={{ flexDirection: "column", alignItems: "stretch", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>Size</span>
              <button
                className="input-delete"
                style={{ opacity: 1, background: "#ffe5e5", color: "#d11a2a", width: 28, height: 28 }}
                onClick={() => onChange({ ...data, logo: null })}
                title="Remove Logo"
              >
                ✕
              </button>
            </div>

            <input
              type="range"
              min="50"
              max="400"
              value={data.logoSize || 150}
              onChange={(e) => onChange({ ...data, logoSize: parseInt(e.target.value) })}
              style={{ width: "100%", accentColor: "#ff7a00" }}
            />
          </div>
        )}
      </div>

      <div className="editor-section">
        {/* Startup Name */}
        <label style={{ fontSize: 13, fontWeight: 600, color: "#888", marginBottom: -8 }}>STARTUP</label>
        <div className="input-card">
          <input
            ref={titleRef}
            className="input"
            value={data.startupName}
            placeholder="Startup Name"
            onChange={(e) =>
              onChange({ ...data, startupName: e.target.value })
            }
          />
        </div>
      </div>

      <div className="editor-section">
        {/* Slogan */}
        <label style={{ fontSize: 13, fontWeight: 600, color: "#888", marginBottom: -8 }}>SLOGAN</label>
        <div className="input-card">
          <input
            ref={subtitleRef}
            className="input"
            value={data.slogan}
            placeholder="Slogan"
            onChange={(e) =>
              onChange({ ...data, slogan: e.target.value })
            }
          />
        </div>
      </div>
    </div>
  );
}
