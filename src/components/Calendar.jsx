import { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
} from "date-fns";

export default function Calendar() {
  const currentDate = new Date();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const days = eachDayOfInterval({
    start: startOfMonth(currentDate),
    end: endOfMonth(currentDate),
  });

  const startingDayIndex = getDay(startOfMonth(currentDate));
  const emptyDays = Array.from({ length: startingDayIndex });

  // Holiday Markers Logic (For Extra Points)
  const mockHolidays = [
    format(
      new Date(currentDate.getFullYear(), currentDate.getMonth(), 10),
      "yyyy-MM-dd",
    ),
    format(
      new Date(currentDate.getFullYear(), currentDate.getMonth(), 25),
      "yyyy-MM-dd",
    ),
  ];

  const handleClick = (day) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else {
      if (day < startDate) {
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    }
  };

  const isInRange = (day) => {
    if (startDate && endDate) {
      return day >= startDate && day <= endDate;
    }
    return false;
  };

  return (
    <div className="w-full h-full flex flex-col justify-center">
      {/* Days of the Week */}
      <div className="grid grid-cols-7 text-center font-bold text-xs text-sky-600 uppercase tracking-wider mb-4">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* Dates Grid */}
      <div className="grid grid-cols-7 gap-y-3 text-sm font-medium">
        {emptyDays.map((_, i) => (
          <div key={`empty-${i}`} className="p-2"></div>
        ))}

        {days.map((day, i) => {
          const formattedDayStr = format(day, "yyyy-MM-dd");
          const isStart = startDate?.toDateString() === day.toDateString();
          const isEnd = endDate?.toDateString() === day.toDateString();
          const inRange = isInRange(day);
          const isHoliday = mockHolidays.includes(formattedDayStr);

          return (
            <div key={i} className="relative flex justify-center py-1 h-12">
              {/* Range Background */}
              {inRange && (
                <div
                  className={`absolute top-1 bottom-1 bg-sky-100 -z-0 transition-all duration-300
                    ${isStart ? "left-1/2 right-0 rounded-l-full" : ""}
                    ${isEnd ? "right-1/2 left-0 rounded-r-full" : ""}
                    ${!isStart && !isEnd ? "inset-x-0" : ""}
                  `}
                />
              )}

              {/* Date Button */}
              <button
                onClick={() => handleClick(day)}
                className={`
                  h-10 w-10 flex flex-col items-center justify-center rounded-full transition-all duration-300 z-10 relative outline-none
                  ${isStart || isEnd ? "bg-sky-500 text-white shadow-md font-bold" : "text-slate-600"}
                  ${!isStart && !isEnd && inRange ? "text-sky-800 font-bold" : ""}
                  ${!isStart && !isEnd && !inRange ? "hover:bg-slate-100 hover:text-sky-500" : ""}
                `}
              >
                <span>{format(day, "d")}</span>

                {/* Holiday Dot Indicator */}
                {isHoliday && !isStart && !isEnd && (
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full absolute bottom-1"></span>
                )}
                {isHoliday && (isStart || isEnd) && (
                  <span className="w-1.5 h-1.5 bg-white rounded-full absolute bottom-1"></span>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
