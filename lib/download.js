import PptxGenJS from "pptxgenjs";


export const downloadPPTX = async (slides, theme) => {
    try {
        console.log("Initializing PptxGenJS...");
        const pptx = new PptxGenJS();
        pptx.layout = "LAYOUT_16x9";

        // Helper to strip # from hex code if present
        const cleanColor = (color) => color ? color.replace("#", "") : "363636";
        const accentColor = cleanColor(theme?.accentColor || "#ff7a18");
        const fontFace = theme?.font || "Inter";

        console.log("Adding slides with theme:", { accentColor, fontFace });
        slides.forEach((slide) => {
            const s = pptx.addSlide();

            // 1. Set Background to White (Global)
            s.background = { color: "FFFFFF" };

            // 2. Add Watermark (Global)
            // Positioned bottom-right: x=~8.8 inches, y=~5 inches (assuming 16x9 inches roughly)
            // Using pixels-to-inches approx or % helper if available, but hard numbers work best here.
            s.addImage({
                path: "https://i.ibb.co/hF3zr572/Add-a-subheading-9.png",
                x: 8.8, // Right side
                y: 5.2, // Bottom corner
                w: 1.0,
                h: 0.3, // Approximate aspect ratio
                transparency: 40, // 0.6 opacity = 40% transparency? pptxgenjs uses transparency %
            });

            if (slide.type === "cover") {
                if (slide.data.logo) {
                    // Convert pixels to inches (approx 96dpi)
                    const logoWidth = (slide.data.logoSize || 150) / 96;
                    const logoHeight = logoWidth; // Assuming square/contain aspect for now, or letting it scale
                    s.addImage({
                        data: slide.data.logo,
                        x: (10 - logoWidth) / 2, // Center horizontally (10 inch width)
                        y: 0.5,
                        w: logoWidth,
                        h: logoHeight,
                        sizing: { type: "contain", w: logoWidth, h: logoHeight }
                    });
                }

                s.addText(slide.data.startupName, {
                    x: 0.5,
                    y: 2.5, // Pushed down slightly to make room for logo
                    w: 9,
                    fontSize: 44,
                    bold: true,
                    align: "center",
                    color: "363636",
                    fontFace: fontFace,
                });
                s.addText(slide.data.slogan, {
                    x: 0.5,
                    y: 3.5,
                    w: 9,
                    fontSize: 24,
                    align: "center",
                    fontFace: fontFace,
                });
            } else {
                // 🔥 GENERIC CONTENT SLIDES (Problem, Solution, Market, etc.)
                // Uses the same layout: Label (top-left), Headline, Bullet Points

                s.addText(slide.data.label || "Slide", {
                    x: 0.5,
                    y: 0.5,
                    w: 9,
                    fontSize: 14,
                    color: accentColor,
                    bold: true,
                    fontFace: fontFace,
                    charSpacing: 3 // approx letterSpacing 1px
                });
                s.addText(slide.data.headline, {
                    x: 0.5,
                    y: 1,
                    w: 9,
                    fontSize: 32,
                    bold: true,
                    color: "363636",
                    fontFace: fontFace,
                });

                if (slide.data.points && slide.data.points.length > 0) {
                    slide.data.points.forEach((point, i) => {
                        s.addText(`• ${point}`, {
                            x: 1,
                            y: 2 + i * 0.5,
                            w: 8,
                            fontSize: 18,
                            color: "363636",
                            fontFace: fontFace,
                        });
                    });
                }

                // 🔥 EXPORT UPLOADED IMAGES
                if (slide.data.images && slide.data.images.length > 0) {
                    // Render in a row at the bottom, matching ProblemSlide.js layout
                    // ProblemSlide uses height=180px (~1.875 inches)
                    // We'll place them starting at y=5.5 (leaving space at bottom)
                    // And stagger x

                    slide.data.images.forEach((img, i) => {
                        const src = typeof img === 'string' ? img : img.url;
                        if (!src) return;

                        // Approx 2 inches wide, 1.8 inches high (to match 180px height roughly)
                        s.addImage({
                            data: src, // pptxgenjs detects data URLs
                            x: 1 + (i * 2.5), // Stagger by 2.5 inches
                            y: 4.8,
                            w: 2.2, // Fixed width approach or contain
                            h: 1.5,
                            sizing: { type: "contain", w: 2.2, h: 1.5 }
                        });
                    });
                }
            }
        });

        console.log("Generating Blob...");
        // Use built-in writeFile for better handling
        await pptx.writeFile({ fileName: "Pitchdeckify.pptx" });

        console.log("Download triggered.");
    } catch (error) {
        console.error("Error generating PPTX:", error);
        alert("Failed to generate PowerPoint. Check console for details.");
    }
};
