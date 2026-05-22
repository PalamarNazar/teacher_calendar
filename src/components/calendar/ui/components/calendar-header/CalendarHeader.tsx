import { useCalendar } from "@/components/calendar/model/hooks/useCalendar";
import { InitialView } from "@/components/calendar/model/types/initial-view.types";
import { addDays, format, subDays } from "date-fns";
import { Dispatch, SetStateAction } from "react";

interface CalendarHeaderProps {
  currentStartDate: Date;
  initialView: InitialView;
  setCurrentStartDate: Dispatch<SetStateAction<Date>>
}

export const CalendarHeader = ({
  currentStartDate,
  initialView,
  setCurrentStartDate
}: CalendarHeaderProps) => {
  const { daysCount, days, view } = useCalendar({
    initialView,
    currentStartDate,
  });
  
  const handleNavigate = (direction: "back" | "forward") => {
    const amount = daysCount;
    setCurrentStartDate((prev) =>
      direction === "forward" ? addDays(prev, amount) : subDays(prev, amount),
    );
  };

  return (
    <div className="flex items-center justify-between gap-x-2 p-4 border-b">
      <div className="flex gap-2">
        <button
          onClick={() => handleNavigate("back")}
          className="p-2 border rounded hover:bg-gray-50"
        >
          {" "}
          &lt;{" "}
        </button>
        <button
          onClick={() => handleNavigate("forward")}
          className="p-2 border rounded hover:bg-gray-50"
        >
          {" "}
          &gt;{" "}
        </button>
      </div>
      <h2 className="font-bold text-sm lg:text-lg whitespace-nowrap">
        {format(days[0], "MMM d")} —{" "}
        {format(days[days.length - 1], "MMM d, yyyy")}
      </h2>
      <div className="text-sm whitespace-nowrap text-gray-500 uppercase font-semibold">
        {view} view
      </div>
    </div>
  );
};
