import { useCalendar } from "@/components/calendar/model/hooks/useCalendar";
import { getCellContent } from "@/components/calendar/model/lib/getCellContent";
import {
  Lesson,
  OnSlotSelect,
  ScheduleItem,
} from "@/components/calendar/model/types/calendar.types";
import { InitialView } from "@/components/calendar/model/types/initial-view.types";
import { format } from "date-fns";

interface CalendarTableProps {
  schedule: ScheduleItem[];
  lessons: Lesson[];
  onSlotSelect?: OnSlotSelect;
  currentStartDate: Date;
  initialView: InitialView;
}

export const CalendarTable = ({
  lessons,
  onSlotSelect,
  schedule,
  currentStartDate,
  initialView,
}: CalendarTableProps) => {
  const { daysCount, days } = useCalendar({
    currentStartDate,
    initialView,
  });
  const timeSlots = Array.from({ length: 48 }).map((_, i) => {
    const totalMinutes = i * 30;
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
  });

  return (
    <div className="flex flex-col overflow-y-auto max-h-[80vh]">
      <div
        className="grid border-b sticky top-0 bg-white z-10"
        style={{ gridTemplateColumns: `80px repeat(${daysCount}, 1fr)` }}
      >
        <div className="p-2 border-r"></div>
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className="p-2 text-center border-r last:border-r-0"
          >
            <div className="text-xs uppercase text-gray-500">
              {format(day, "EEE")}
            </div>
            <div className="font-bold">{format(day, "d")}</div>
          </div>
        ))}
      </div>

      {timeSlots.map((time) => (
        <div
          key={time}
          className="grid border-b last:border-b-0 min-h-10"
          style={{ gridTemplateColumns: `80px repeat(${daysCount}, 1fr)` }}
        >
          <div className="text-xs text-gray-400 p-2 border-r flex items-start justify-center">
            {time}
          </div>

          {days.map((day) => {
            const content = getCellContent(day, time, lessons, schedule);
            return (
              <div
                key={`${day.toISOString()}-${time}`}
                onClick={() => {
                  if (content.type === "available") {
                    if (onSlotSelect) {
                      onSlotSelect(content.data);
                    }
                  } else if (content.type === "booked") {
                    alert(`Lesson with ${content.data.student}`);
                  }
                }}
                className={`
    p-1 border-r last:border-r-0 transition-colors text-[10px]
    ${content.type === "available" ? "bg-green-200 hover:bg-green-300 cursor-pointer" : ""}
    ${content.type === "booked" ? "bg-red-300 hover:bg-red-400 font-bold cursor-pointer" : ""}
    ${content.type === "off" ? "bg-gray-50 cursor-default" : ""}
  `}
              >
                {content.label}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
