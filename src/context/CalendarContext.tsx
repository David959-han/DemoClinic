"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type CalendarType = "gregorian" | "hijri";

interface CalendarContextValue {
  calendarType: CalendarType;
  toggleCalendar: () => void;
}

const CalendarContext = createContext<CalendarContextValue>({
  calendarType: "gregorian",
  toggleCalendar: () => {},
});

export function CalendarProvider({ children }: { children: ReactNode }) {
  const [calendarType, setCalendarType] = useState<CalendarType>("gregorian");

  useEffect(() => {
    const saved = localStorage.getItem("calendar_type");
    if (saved === "hijri" || saved === "gregorian") {
      setCalendarType(saved);
    }
  }, []);

  const toggleCalendar = () => {
    setCalendarType((prev) => {
      const next = prev === "gregorian" ? "hijri" : "gregorian";
      localStorage.setItem("calendar_type", next);
      return next;
    });
  };

  return (
    <CalendarContext.Provider value={{ calendarType, toggleCalendar }}>
      {children}
    </CalendarContext.Provider>
  );
}

export const useCalendar = () => useContext(CalendarContext);
