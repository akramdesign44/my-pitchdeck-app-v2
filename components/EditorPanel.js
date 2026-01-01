import CoverEditor from "./editors/CoverEditor";
import ProblemEditor from "./editors/ProblemEditor";

export default function EditorPanel({ slide, onUpdate, focusField, onFocusConsumed }) {
  if (!slide) return <div className="editor-empty">Select a slide to edit</div>;

  switch (slide.type) {
    case "cover":
      return (
        <CoverEditor
          data={slide.data}
          onChange={(newData) => onUpdate(newData)}
          focusField={focusField}
          onFocusConsumed={onFocusConsumed}
        />
      );

    // 🔥 Reuse ProblemEditor for ALL generic content slides
    default:
      return (
        <ProblemEditor
          data={slide.data}
          onChange={(newData) => onUpdate(newData)}
          focusField={focusField}
          onFocusConsumed={onFocusConsumed}
        />
      );
  }
}
