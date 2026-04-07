import { useState } from "react";
import Calendar from "./components/Calendar";
import Notes from "./components/Notes";
import { format } from "date-fns";
import { Image as ImageIcon } from "lucide-react";

// UPDATE: Ab hum Unsplash URLs ki jagah public folder wali local images use kar rahe hain
const heroImages = [
  "/calendar-hero.jpg", // First image
  "/Mountains.jpg", // Second image (Capital 'M' as per your folder)
  "/Nature.jpg", // Third image (Capital 'N' as per your folder)
];

export default function App() {
  const [currentThemeObj, setCurrentThemeObj] = useState(0);

  const currentDate = new Date();
  const currentMonth = format(currentDate, "MMMM");
  const currentYear = format(currentDate, "yyyy");

  const handleThemeSwitch = () => {
    setCurrentThemeObj((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-4 sm:p-8 font-sans">
      {/* Wall Calendar Container */}
      <div className="bg-white w-full max-w-[800px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] relative flex flex-col items-center overflow-hidden">
        {/* Top Wire Binding for physical aesthetic */}
        <div className="absolute top-[5px] w-[80%] flex justify-between z-20">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-5 bg-slate-800 rounded-full shadow-sm opacity-80"
            ></div>
          ))}
        </div>

        {/* TOP SECTION: Hero Image + Blue Geometric Overlay */}
        <div className="relative w-full h-[350px] sm:h-[450px] overflow-hidden bg-slate-100 group">
          <img
            src={heroImages[currentThemeObj]}
            alt="Calendar Hero"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Creative Liberty: Theme Switcher */}
          <button
            onClick={handleThemeSwitch}
            className="absolute top-8 right-6 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 border border-white/20 z-10"
          >
            <ImageIcon size={16} />
            Change Theme
          </button>

          {/* Blue Geometric SVG Overlay matching the PDF */}
          <div className="absolute bottom-0 w-full h-40 z-0">
            <svg
              viewBox="0 0 1000 200"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-xl"
            >
              <path
                d="M0,120 L250,200 L500,100 L1000,0 L1000,200 L0,200 Z"
                fill="#0ea5e9"
              />
            </svg>

            <div className="absolute right-8 bottom-8 text-right text-white">
              <p className="text-xl sm:text-2xl font-light tracking-widest opacity-90">
                {currentYear}
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-wider">
                {currentMonth}
              </h2>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Notes & Calendar Grid */}
        <div className="w-full flex flex-col md:flex-row p-8 sm:p-12 gap-10 bg-white z-10">
          <div className="w-full md:w-[35%] pt-2">
            <Notes />
          </div>
          <div className="w-full md:w-[65%]">
            <Calendar />
          </div>
        </div>
      </div>
    </div>
  );
}
