"use client";

import { Calendar } from "@/components/calendar";

export default function Home() {
  const scheduleData = [
    {
      startTime: "2025-08-23T22:30:00+00:00",
      endTime: "2025-08-24T02:29:59+00:00",
    },
    {
      startTime: "2025-08-25T01:30:00+00:00",
      endTime: "2025-08-25T04:59:59+00:00",
    },
    {
      startTime: "2025-08-25T11:00:00+00:00",
      endTime: "2025-08-25T19:29:59+00:00",
    },
    {
      startTime: "2025-08-27T02:30:00+00:00",
      endTime: "2025-08-27T06:59:59+00:00",
    },
    {
      startTime: "2025-08-28T23:00:00+00:00",
      endTime: "2025-08-29T08:29:59+00:00",
    },
    {
      startTime: "2025-08-30T22:30:00+00:00",
      endTime: "2025-08-31T02:29:59+00:00",
    },
    {
      startTime: "2025-09-01T01:30:00+00:00",
      endTime: "2025-09-01T04:59:59+00:00",
    },
    {
      startTime: "2025-09-01T11:00:00+00:00",
      endTime: "2025-09-01T19:29:59+00:00",
    },
  ];
  const lessonsData = [
    {
      id: 52,
      duration: 60,
      startTime: "2025-08-25T13:30:00+00:00",
      endTime: "2025-08-25T14:29:59+00:00",
      student: "Alex",
    },
    {
      id: 53,
      duration: 60,
      startTime: "2025-09-01T11:00:00+00:00",
      endTime: "2025-09-01T11:59:59+00:00",
      student: "Anna",
    },
    {
      id: 40,
      duration: 30,
      startTime: "2025-08-25T11:00:00+00:00",
      endTime: "2025-08-25T11:29:59+00:00",
      student: "Jhon",
    },
    {
      id: 21,
      duration: 90,
      startTime: "2025-08-27T02:30:00+00:00",
      endTime: "2025-08-27T03:59:59+00:00",
      student: "Nastia",
    },
  ];

  return (
    <div className="mx-auto max-w-360 w-full px-4 py-2">
      <Calendar
        startDate={new Date("2025-08-23")}
        schedule={scheduleData}
        lessons={lessonsData}
        onSlotSelect={(slot) => alert(`Selected: ${slot.startTime}`)}
      />
    </div>
  );
}
