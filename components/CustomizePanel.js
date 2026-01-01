export default function CustomizePanel({ theme, onUpdate, onBack }) {
    const fonts = ["Inter", "Roboto", "Playfair Display", "Courier New"];
    const colors = ["#ff7a18", "#2563eb", "#16a34a", "#db2777", "#9333ea"];

    return (
        <div className="customize-panel p-4" style={{ padding: 20 }}>
            <button
                onClick={onBack}
                style={{ marginBottom: 20, cursor: 'pointer', background: 'none', border: 'none', textDecoration: 'underline' }}
            >
                ← Back to Slides
            </button>
            <h2 style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 20 }}>Customize Theme</h2>

            <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", marginBottom: 8, fontWeight: 500 }}>
                    Accent Color
                </label>
                <div style={{ display: "flex", gap: 10 }}>
                    {colors.map((c) => (
                        <button
                            key={c}
                            onClick={() => onUpdate({ ...theme, accentColor: c })}
                            style={{
                                width: 32,
                                height: 32,
                                borderRadius: "50%",
                                backgroundColor: c,
                                border: theme.accentColor === c ? "3px solid #000" : "1px solid #ddd",
                                cursor: "pointer",
                            }}
                        />
                    ))}
                </div>
            </div>

            <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", marginBottom: 8, fontWeight: 500 }}>
                    Font Family
                </label>
                <select
                    value={theme.font}
                    onChange={(e) => onUpdate({ ...theme, font: e.target.value })}
                    style={{
                        width: "100%",
                        padding: 10,
                        borderRadius: 6,
                        border: "1px solid #ddd",
                    }}
                >
                    {fonts.map((f) => (
                        <option key={f} value={f}>
                            {f}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
