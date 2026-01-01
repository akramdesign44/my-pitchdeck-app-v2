import { useEffect, useRef } from "react";

export default function ProblemEditor({ data, onChange, focusField, onFocusConsumed }) {
  const inputRefs = useRef({});

  // 🔥 RESTORE FOCUS LOGIC
  useEffect(() => {
    if (focusField) {
      if (focusField === "headline" && inputRefs.current["headline"]) {
        inputRefs.current["headline"].focus();
        onFocusConsumed();
      } else if (focusField.startsWith("point-") && inputRefs.current[focusField]) {
        inputRefs.current[focusField].focus();
        onFocusConsumed();
      }
    }
  }, [focusField, onFocusConsumed]);

  const images = data.images || [];

  const handleAddField = () => {
    const currentPoints = data.points || [];
    onChange({ ...data, points: [...currentPoints, "New Point"] });
  };

  const handlePointChange = (index, val) => {
    const newPoints = [...(data.points || [])];
    newPoints[index] = val;
    onChange({ ...data, points: newPoints });
  };

  const deletePoint = (index) => {
    const newPoints = (data.points || []).filter((_, i) => i !== index);
    onChange({ ...data, points: newPoints });
  };

  // 🔥 IMAGE UPLOAD LOGIC
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // 🔥 Check file size (limit to ~5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("⚠️ Image is too large (>5MB). Please use a smaller or compressed image to prevent saving errors.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        // Create full object for new image
        const newImg = {
          url: reader.result,
          x: 50,
          y: 350,
          width: 300
        };
        onChange({ ...data, images: [...images, newImg] });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    onChange({ ...data, images: newImages });
  };

  const updateImageSize = (index, newWidth) => {
    const newImages = [...images];
    // Hande migration if string
    const img = newImages[index];
    if (typeof img === 'string') {
      newImages[index] = { url: img, x: 50, y: 350, width: Number(newWidth) };
    } else {
      newImages[index] = { ...img, width: Number(newWidth) };
    }
    onChange({ ...data, images: newImages });
  };

  return (
    <div className="editor-group">
      <h3>Editing Content</h3>

      <div className="input-label">Headline</div>
      <div className="input-card">
        <input
          ref={el => inputRefs.current["headline"] = el}
          className="input"
          value={data.headline || ""}
          onChange={(e) => onChange({ ...data, headline: e.target.value })}
          placeholder="Slide Headline"
        />
      </div>

      <div className="input-label">Bullet Points</div>
      {data.points?.map((point, i) => (
        <div className="input-card" key={i}>
          <input
            ref={el => inputRefs.current[`point-${i}`] = el}
            className="input"
            value={point}
            onChange={(e) => handlePointChange(i, e.target.value)}
            placeholder={`Point ${i + 1}`}
          />
          <button className="input-delete" onClick={() => deletePoint(i)}>
            🗑️
          </button>
        </div>
      ))}

      <button className="add-content-btn" onClick={handleAddField}>
        + Add Point
      </button>

      {/* 🔥 IMAGES SECTION */}
      <div className="input-label" style={{ marginTop: 24 }}>Images</div>

      <div className="images-list" style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
        {images.map((img, i) => {
          const isLegacy = typeof img === 'string';
          const url = isLegacy ? img : img.url;
          const width = isLegacy ? 200 : (img.width || 200);

          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#f5f5f5', padding: 8, borderRadius: 8 }}>
              <img src={url} alt="slide-img" style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} />

              {/* SIZE CONTROLS */}
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 10, color: '#666', marginBottom: 2, display: 'block' }}>Size: {width}px</label>
                <input
                  type="range"
                  min="50"
                  max="800"
                  value={width}
                  onChange={(e) => updateImageSize(i, e.target.value)}
                  style={{ width: '100%' }}
                />
              </div>

              <button
                onClick={() => removeImage(i)}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: '#ff4d4d',
                  color: 'white',
                  border: 'none',
                  fontSize: 14,
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>

      <label className="add-content-btn" style={{ display: 'block', textAlign: 'center', background: '#333', cursor: 'pointer' }}>
        + Add Image
        <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} />
      </label>

    </div>
  );
}
