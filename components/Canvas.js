import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import CoverSlide from "./slides/CoverSlide";
import ProblemSlide from "./slides/ProblemSlide";

const BASE_WIDTH = 1200; // Fixed resolution reference
const BASE_HEIGHT = 675; // 16:9 of 1200

export default function Canvas({ slide, theme, onEdit, isPreview, onUpdateData }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!containerRef.current) return;
    const updateScale = () => {
      const { clientWidth, clientHeight } = containerRef.current;
      const scaleX = clientWidth / BASE_WIDTH;
      const scaleY = clientHeight / BASE_HEIGHT;
      const newScale = Math.min(scaleX, scaleY);
      setScale(isPreview ? newScale : newScale * 0.95); // 🔥 0.95 safety margin to see edges clearly
    };

    // Initial calculation
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [isPreview]);

  if (!slide) return <div className="center-message">No Slide Selected</div>;

  return (
    <div
      className={`center ${isPreview ? 'preview-mode' : ''}`}
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden"
      }}
    >
      <div
        className={isPreview ? "slide-preview" : "slide-canvas"}
        style={{
          width: BASE_WIDTH,
          height: BASE_HEIGHT,
          backgroundColor: "#fff",
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          boxShadow: isPreview ? "none" : "0 4px 20px rgba(0,0,0,0.1)",
          position: "relative",
          overflow: "hidden",
          flexShrink: 0, // 🔥 Prevent squashing
          aspectRatio: "16/9", // 🔥 Force Ratio
        }}
      >
        {/* WATERMARK */}
        <div style={{
          position: "absolute",
          bottom: 30, // 🔥 Reverted to original placement
          right: 30, // 🔥 Reverted to original placement
          opacity: 0.5, // 🔥 Original subtle opacity
          pointerEvents: "none",
          width: 240, // 🔥 Increased size
          zIndex: 10
        }}>
          <img src="https://i.ibb.co/hF3zr572/Add-a-subheading-9.png" alt="Pitch" style={{ width: "100%" }} />
        </div>

        {slide.type === "cover" ? (
          <CoverSlide
            data={slide.data}
            theme={theme}
            onEdit={onEdit}
            onUpdateData={onUpdateData}
          />
        ) : (
          <ProblemSlide
            data={slide.data}
            theme={theme}
            onEdit={onEdit}
            onUpdateData={onUpdateData}
            isPreview={isPreview}
          />
        )}
      </div>
    </div>
  );
}
