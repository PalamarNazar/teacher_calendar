export interface ScheduleItem {
  startTime: string;
  endTime: string;
};

export interface Lesson {
  id: number;
  duration: number;
  startTime: string;
  endTime: string;
  student: string;
};

export type CellContent =
  | {
      type: "available";
      label: string;
      data: { startTime: Date; endTime: Date };
    }
  | { type: "booked"; label: string; data: Lesson }
  | { type: "off"; label: string; data: null };

export type OnSlotSelect = (slot: { startTime: Date; endTime: Date }) => void