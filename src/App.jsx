import { useState } from "react";
import Calendar from "./components/Calendar";
import EventForm from "./components/EventForm";
import { toDateKey } from "./utils/date";

export default function App() {
  const [selectedDate, setSelectedDate] = useState(toDateKey(new Date()));

  return (
    <main className="app">
      <h1>לוח שנה</h1>
      <Calendar selectedDate={selectedDate} onSelect={setSelectedDate} />
      <EventForm selectedDate={selectedDate} />
    </main>
  );
}
