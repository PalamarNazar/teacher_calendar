"use client";

import { addDays } from "date-fns";
import { useEffect, useState } from "react";
import { InitialView } from "../types/initial-view.types";

interface CalendarConfigOptions {
  initialView: InitialView;
  currentStartDate: Date;
}

export const useCalendar = ({
  initialView,
  currentStartDate,
}: CalendarConfigOptions) => {
  const [view, setView] = useState(initialView);


  const daysCount = view === "day" ? 1 : view === "3days" ? 3 : 7;
  const days = Array.from({ length: daysCount }).map((_, i) =>
    addDays(currentStartDate, i),
  );

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setView("day");
      else if (window.innerWidth < 1024) setView("3days");
      else setView("week");
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return {
    view,
    setView,
    currentStartDate,
    daysCount,
    days,
  };
};
