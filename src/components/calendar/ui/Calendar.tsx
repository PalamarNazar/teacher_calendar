import { useState } from "react";
import type { CalendarProps } from "./Calendar.types";
import { CalendarHeader } from "./components/calendar-header/CalendarHeader";
import { CalendarTable } from "./components/calendar-table/CalendarTable";
import { startOfDay } from "date-fns";

export const Calendar = ({
  initialView = "week",
  startDate: initialStartDate,
  schedule,
  lessons,
  onSlotSelect,
}: CalendarProps) => {
  const [currentStartDate, setCurrentStartDate] = useState(
    startOfDay(initialStartDate),
  );
  return (
    <div className="flex flex-col w-full h-full bg-white border rounded-lg overflow-hidden">
      <CalendarHeader
        currentStartDate={currentStartDate}
        setCurrentStartDate={setCurrentStartDate}
        initialView={initialView}
      />
      <CalendarTable
        currentStartDate={currentStartDate}
        initialView={initialView}
        lessons={lessons}
        onSlotSelect={onSlotSelect}
        schedule={schedule}
      />
    </div>
  );
};

export default Calendar;
