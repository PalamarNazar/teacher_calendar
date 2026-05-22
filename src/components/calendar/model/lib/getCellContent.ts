import {
  addMinutes,
  areIntervalsOverlapping,
  isWithinInterval,
  parseISO,
  startOfDay,
} from "date-fns";
import { CellContent, Lesson, ScheduleItem } from "../types/calendar.types";

export const getCellContent = (
  day: Date,
  timeStr: string,
  lessons: Lesson[],
  schedule: ScheduleItem[],
): CellContent => {
  const [hours, mins] = timeStr.split(":").map(Number);
  const cellStart = addMinutes(startOfDay(day), hours * 60 + mins);
  const cellEnd = addMinutes(cellStart, 30);

  const lesson = lessons.find((l) =>
    areIntervalsOverlapping(
      { start: cellStart, end: cellEnd },
      { start: parseISO(l.startTime), end: parseISO(l.endTime) },
    ),
  )!;

  if (lesson) {
    const isFirstCell =
      parseISO(lesson.startTime).getTime() === cellStart.getTime();
    return {
      type: "booked",
      label: isFirstCell ? `${lesson.student} (${lesson.duration}m)` : "",
      data: lesson,
    };
  }

  const isAvailable = schedule.some((s) =>
    isWithinInterval(cellStart, {
      start: parseISO(s.startTime),
      end: parseISO(s.endTime),
    }),
  );

  if (isAvailable)
    return {
      type: "available",
      label: "Free",
      data: { startTime: cellStart, endTime: cellEnd },
    };

  return { type: "off", label: "", data: null };
};
