import { useState, useEffect } from "react";
import Canvas from "../components/Canvas";
import EditorPanel from "../components/EditorPanel";
import Sidebar from "../components/Sidebar";
import CustomizePanel from "../components/CustomizePanel";
import AddSlideModal from "../components/AddSlideModal"; // 🔥 Import Modal
import { slideTemplates } from "../lib/slideTemplates";
import { downloadPPTX } from "../lib/download";


export default function Home() {
  const [slides, setSlides] = useState([
    slideTemplates.cover(),
  ]);

  const [activeSlideId, setActiveSlideId] = useState(
    slides[0].id
  );

  const [showModal, setShowModal] = useState(false); // 🔥 Modal State

  const [darkMode, setDarkMode] = useState(false); // 🔥 Dark Mode State
  const [isPreview, setIsPreview] = useState(false); // 🔥 Preview Mode State

  const [activeTab, setActiveTab] = useState("content"); // 'content' | 'customize'
  const [theme, setTheme] = useState({
    accentColor: "#ff7a18",
    font: "Inter",
  });
  const [focusField, setFocusField] = useState(null);

  // ... (local storage effects) ...

  // 🔥 KEYBOARD NAVIGATION & FULLSCREEN FOR PREVIEW
  useEffect(() => {
    if (isPreview) {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch((err) => {
          console.error(`Error attempting to enable fullscreen: ${err.message}`);
        });
      }
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(err => console.error(err));
      }
    }
  }, [isPreview]);

  useEffect(() => {
    // Sync state if user exits via ESC
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsPreview(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isPreview) return;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        setSlides((currentSlides) => {
          // Find index using functional state to ensure freshness
          // Changing activeSlideId requires finding it based on current slides? 
          // Actually we need to read the STATE of activeSlideId.
          // But inside event listener, state might be stale if not dependency.
          // Easier: Just use activeSlideId from closure if included in dep array.
          return currentSlides;
        });

        // Let's implement simpler logic:
        const currentIndex = slides.findIndex(s => s.id === activeSlideId);
        if (currentIndex < slides.length - 1) {
          setActiveSlideId(slides[currentIndex + 1].id);
        }
      } else if (e.key === "ArrowLeft") {
        const currentIndex = slides.findIndex(s => s.id === activeSlideId);
        if (currentIndex > 0) {
          setActiveSlideId(slides[currentIndex - 1].id);
        }
      } else if (e.key === "Escape") {
        setIsPreview(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPreview, activeSlideId, slides]);


  // ... (rest of local storage hooks) ...

  // 🔥 LOAD FROM LOCAL STORAGE ON MOUNT
  useEffect(() => {
    const savedSlides = localStorage.getItem("pitchdeck_slides");
    const savedTheme = localStorage.getItem("pitchdeck_theme");
    const savedDarkMode = localStorage.getItem("pitchdeck_darkMode");

    if (savedSlides) {
      try {
        setSlides(JSON.parse(savedSlides));
      } catch (e) {
        console.error("Failed to parse slides", e);
      }
    }
    if (savedTheme) {
      try {
        setTheme(JSON.parse(savedTheme));
      } catch (e) {
        console.error("Failed to parse theme", e);
      }
    }
    if (savedDarkMode) {
      setDarkMode(savedDarkMode === "true");
    }
  }, []);

  // 🔥 SAVE TO LOCAL STORAGE ON CHANGE
  useEffect(() => {
    try {
      localStorage.setItem("pitchdeck_slides", JSON.stringify(slides));
    } catch (e) {
      console.error("LocalStorage Save Failed:", e);
      if (e.name === 'QuotaExceededError') {
        // Only alert once or throttle? For now, alert to explain the crash risk.
        alert("⚠️ Storage Full! Your image is too large to save locally. Please use a smaller image or delete some content.");
      }
    }
  }, [slides]);

  useEffect(() => {
    localStorage.setItem("pitchdeck_theme", JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("pitchdeck_darkMode", darkMode);
  }, [darkMode]);

  const activeSlide = slides.find(
    (s) => s.id === activeSlideId
  );

  const updateActiveSlideData = (newData) => {
    setSlides((prev) =>
      prev.map((s) =>
        s.id === activeSlideId
          ? { ...s, data: newData }
          : s
      )
    );
  };

  const addSlide = (type) => {
    const template = slideTemplates[type] || slideTemplates.problem;
    const newSlide = template();
    setSlides((prev) => [...prev, newSlide]);
    setActiveSlideId(newSlide.id);
    setShowModal(false); // Close modal
  };

  const deleteSlide = (id) => {
    setSlides((prev) => {
      const filtered = prev.filter((s) => s.id !== id);

      if (id === activeSlideId) {
        const index = prev.findIndex((s) => s.id === id);
        const nextSlide =
          filtered[index - 1] || filtered[0];

        if (nextSlide) {
          setActiveSlideId(nextSlide.id);
        }
      }

      return filtered;
    });
  };

  const handleDownload = async () => {
    await downloadPPTX(slides, theme);
  };

  // Direct manipulation handler
  const handleCanvasClick = (fieldId) => {
    setActiveTab("content");
    setFocusField(fieldId);
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""} ${isPreview ? "preview" : ""}`} style={{ fontFamily: theme.font }}>
      <AddSlideModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSelect={addSlide}
      />

      {/* FLOATING PREVIEW EXIT BUTTON */}
      {/* Only show if previewing */}
      {isPreview && (
        <button
          className="exit-preview-btn"
          onClick={() => setIsPreview(false)}
        >
          ✕ Exit Preview
        </button>
      )}

      {/* HEADER - Hide in Preview */}
      {!isPreview && (
        <header className="header">
          <div className="logo">Pitchdeckify</div>

          <div className="tabs">
            <button
              className={`tab ${activeTab === 'content' ? 'active' : ''}`}
              onClick={() => setActiveTab('content')}
            >
              Content
            </button>
            <button
              className={`tab ${activeTab === 'customize' ? 'active' : ''}`}
              onClick={() => setActiveTab('customize')}
            >
              Customize
            </button>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: 'center' }}>
            {/* PREVIEW BUTTON */}
            <button
              onClick={() => setIsPreview(!isPreview)}
              className="preview-btn" // 🔥 targeting for CSS if needed
              style={{
                background: "transparent",
                border: "2px solid var(--muted)",
                color: "var(--muted)",
                padding: "8px 16px",
                borderRadius: 999,
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6
              }}
            >
              ▶ Preview
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                fontSize: 20,
                padding: 8,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: darkMode ? "#fbbf24" : "#4b5563",
                backgroundColor: darkMode ? "rgba(255,255,255,0.1)" : "#f3f4f6"
              }}
              title="Toggle Dark Mode"
            >
              {darkMode ? "🌙" : "☀️"}
            </button>
            <button className="download" onClick={handleDownload}>Download PPTX</button>
          </div>
        </header>
      )}

      {/* BODY */}
      <div className="body">
        {/* LEFT – SIDEBAR or CUSTOMIZE */}
        {activeTab === 'customize' ? (
          <aside className="sidebar">
            <CustomizePanel
              theme={theme}
              onUpdate={setTheme}
              onBack={() => setActiveTab('content')}
            />
          </aside>
        ) : (
          <Sidebar
            slides={slides}
            activeId={activeSlideId}
            onSelect={setActiveSlideId}
            onAdd={() => setShowModal(true)} // 🔥 Open Modal
            onDelete={deleteSlide}
          />
        )}

        {/* CENTER – CANVAS */}
        <Canvas
          slide={activeSlide}
          theme={theme}
          onEdit={handleCanvasClick}
          onUpdateData={updateActiveSlideData} // 🔥 Pass full update capability to drag items
          isPreview={isPreview} // 🔥 Pass preview state
        />

        {/* RIGHT – EDITOR */}
        <aside className="editor">
          <EditorPanel
            slide={activeSlide}
            onUpdate={updateActiveSlideData}
            focusField={focusField}
            onFocusConsumed={() => setFocusField(null)}
          />
        </aside>
      </div>
    </div>
  );
}
