import { motion, AnimatePresence } from "framer-motion";

const SLIDE_TYPES = [
    { id: "problem", title: "Problem", accent: "em", desc: "[Target users] struggle with [pain] every day." },
    { id: "solution", title: "Solution", desc: "A simple, scalable way to eliminate that pain." },
    { id: "market-validation", title: "Market Validation", desc: "Real users, real traction, real demand." },
    { id: "market-size", title: "Market Size", desc: "A massive and growing opportunity." },
    { id: "business-model", title: "Business Model", desc: "We make money clearly, repeatedly, and profitably." },
    { id: "adoption", title: "Adoption Strategy", desc: "Fast user acquisition with built-in growth loops." },
    { id: "competition", title: "Competition", desc: "A crowded market—but no clear winner." },
    { id: "advantages", title: "Competitive Advantages", desc: "Hard to copy, easy to love." },
    { id: "team", title: "Team", desc: "The right people to win this market." },
    { id: "testimonials", title: "Users Testimonials", desc: "Users say it better than we ever could." },
    { id: "financial", title: "Financial", desc: "Strong growth today, even stronger upside tomorrow." },
    { id: "custom", title: "Custom slide", desc: "Add Custom slide" },
];

export default function AddSlideModal({ isOpen, onClose, onSelect }) {
    if (!isOpen) return null;

    return (
        <div style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999
        }} onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                style={{
                    width: "90%",
                    maxWidth: "1000px",
                    backgroundColor: "var(--bg)", // 🔥 Use variable
                    color: "var(--text)",         // 🔥 Use variable
                    borderRadius: 24,
                    padding: 40,
                    maxHeight: "90vh",
                    overflowY: "auto",
                    position: "relative",
                    boxShadow: "0 20px 50px rgba(0,0,0,0.2)"
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                    <h2 style={{ margin: 0, fontSize: 32, fontWeight: 700, background: "var(--gradient-main)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Add Slide</h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            fontSize: 32,
                            color: "var(--muted)",
                            fontWeight: 700
                        }}
                    >
                        ✕
                    </button>
                </div>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                    gap: 20
                }}>
                    {SLIDE_TYPES.map((type) => (
                        <SlideOption key={type.id} type={type} onSelect={onSelect} />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

function SlideOption({ type, onSelect }) {
    return (
        <div
            className="slide-card"
            onClick={() => onSelect(type.id)}
            style={{
                background: "linear-gradient(var(--white), var(--white)) padding-box, var(--gradient-main) border-box",
                border: "2px solid transparent",
                borderRadius: 20,
                padding: "24px 24px",
                cursor: "pointer",
                position: "relative",
                transition: "all 0.2s ease",
                height: 160,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center"
            }}
        >
            <h3 style={{
                margin: "0 0 12px",
                fontSize: 19,
                fontWeight: 700,
                background: "var(--gradient-main)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
            }}>
                {type.title}
            </h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.4, color: "var(--text)" }}>
                {type.desc}
            </p>

            {/* HOVER PLUS BUTTON */}
            <div className="hover-plus">
                +
            </div>

            <style jsx>{`
        .slide-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }
        .hover-plus {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(0);
          width: 50px;
          height: 50px;
          background: var(--gradient-main);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          font-weight: 300;
          transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          opacity: 0;
        }
        .slide-card:hover .hover-plus {
          transform: translate(-50%, -50%) scale(1);
          opacity: 1;
        }
      `}</style>
        </div>
    );
}
