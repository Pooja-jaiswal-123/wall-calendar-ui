import { useState, useEffect } from "react";

export default function Notes() {
  const [note, setNote] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  // Component load hote hi localStorage se notes fetch karna
  useEffect(() => {
    const saved = localStorage.getItem("calendar-note");
    if (saved) setNote(saved);
  }, []);

  // Text change handle karna
  const handleChange = (e) => {
    setNote(e.target.value);
    setIsSaved(false); // Jaise hi user kuch naya type kare, saved status reset kar do
  };

  // Save button ka logic
  const handleSave = () => {
    localStorage.setItem("calendar-note", note);
    setIsSaved(true);

    // 2 second baad button ko wapas normal state mein lana
    setTimeout(() => {
      setIsSaved(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full w-full relative">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">
          Notes
        </h3>
        {/* Character Count Badge */}
        <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
          {note.length} chars
        </span>
      </div>

      {/* Lined Text Area specifically styled like the reference PDF image */}
      <textarea
        value={note}
        onChange={handleChange}
        placeholder="Write your notes here..."
        className="w-full flex-grow bg-transparent border-none outline-none resize-none text-slate-700 text-sm font-medium placeholder:text-slate-400 mb-4"
        style={{
          // Creates the horizontal notebook lines
          backgroundImage:
            "repeating-linear-gradient(transparent, transparent 31px, #cbd5e1 31px, #cbd5e1 32px)",
          lineHeight: "32px",
          backgroundAttachment: "local",
          minHeight: "220px",
        }}
        spellCheck="false"
      />

      {/* Floating Action Footer with Save Button */}
      <div className="flex justify-end mt-auto pt-2">
        <button
          onClick={handleSave}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all duration-300 transform active:scale-95 flex items-center gap-2
            ${
              isSaved
                ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/30"
                : "bg-sky-500 hover:bg-sky-600 text-white shadow-sky-500/30"
            }
          `}
        >
          {isSaved ? "Saved ✓" : "Save Notes"}
        </button>
      </div>
    </div>
  );
}
