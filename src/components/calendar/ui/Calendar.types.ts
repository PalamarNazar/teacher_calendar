import { Lesson, OnSlotSelect, ScheduleItem } from "../model/types/calendar.types";
import { InitialView } from "../model/types/initial-view.types";

export interface CalendarProps {
  initialView?: InitialView
  startDate: Date;
  schedule: ScheduleItem[];
  lessons: Lesson[];
  onSlotSelect?: OnSlotSelect;
};