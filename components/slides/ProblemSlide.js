import { motion } from "framer-motion";

export default function ProblemSlide({ data, theme, onEdit, onUpdateData, isPreview }) {
  if (!data) return null;

  const handleImageDragEnd = (index, info) => {
    if (!onUpdateData) return;

    const images = [...(data.images || [])];
    const imgData = typeof images[index] === 'string'
      ? { url: images[index], x: 50, y: 400, width: 200 } // Default migration
      : { ...images[index] };

    imgData.x = (imgData.x || 50) + info.offset.x;
    imgData.y = (imgData.y || 400) + info.offset.y;

    images[index] = imgData;
    onUpdateData({ ...data, images });
  };

  return (
    <div style={{
      textAlign: "left",
      width: "100%",
      height: "100%",
      padding: "50px 60px",
      fontFamily: theme?.font
    }}>
      <span
        style={{
          display: "block",
          color: theme?.accentColor || "#ff7a18",
          fontWeight: 700,
          fontSize: 16,
          textTransform: "uppercase",
          letterSpacing: "1px",
          marginBottom: 16
        }}
      >
        {data.label || "Problem"}
      </span>

      <h2
        onClick={() => onEdit && onEdit('headline')}
        style={{
          fontSize: 42,
          fontWeight: 800,
          lineHeight: 1.2,
          margin: "0 0 32px 0",
          color: "#000",
          cursor: "pointer"
        }}
      >
        {data.headline}
      </h2>

      <ul style={{
        paddingLeft: 24,
        marginTop: 0,
        fontSize: 22,
        lineHeight: 1.6,
        color: "#333"
      }}>
        {data.points?.map((p, i) => (
          <li
            key={i}
            style={{ marginBottom: 16, cursor: "pointer" }}
            onClick={() => onEdit && onEdit(`point-${i}`)}
          >
            {p}
          </li>
        ))}
      </ul>

      {/* 🔥 FREELY POSITIONED IMAGES */}
      {data.images && data.images.map((imgItem, i) => {
        if (!imgItem) return null; // Safety check

        // Handle migration from string URL to Object
        const isLegacy = typeof imgItem === 'string';
        const src = isLegacy ? imgItem : imgItem?.url;

        if (!src) return null; // Skip invalid images

        const x = isLegacy ? 50 + (i * 220) : (imgItem.x || 50); // Stagger default
        const y = isLegacy ? 400 : (imgItem.y || 400);
        const width = isLegacy ? 200 : (imgItem.width || 200);

        return (
          <motion.img
            key={i}
            src={src}
            drag={!isPreview} // 🔥 Disable drag in preview
            dragMomentum={false}
            onDragEnd={(e, info) => handleImageDragEnd(i, info)}
            initial={{ x, y, opacity: 0 }}
            animate={{ x, y, opacity: 1, width }} // 🔥 React to data changes
            className="slide-image-element"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              borderRadius: 8,
              cursor: isPreview ? "default" : "move",
              border: isPreview ? "none" : "2px dashed transparent",
            }}
            whileHover={{ border: isPreview ? "none" : "2px dashed #ff7a18" }}
          />
        );
      })}
    </div>
  );
}
