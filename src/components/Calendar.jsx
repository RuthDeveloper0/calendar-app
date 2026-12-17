import { useState } from "react";
import Day from "./Day";
import { toDateKey } from "../utils/date";

const WEEK_DAYS = ["א'", "ב'", "ג'", "ד'", "ה'", "ו'", "ש'"];

export default function Calendar({ selectedDate, onSelect }) {
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));

  // TODO 3: החליפי את שלוש השורות הבאות ב-useGetEventsQuery
  const events = [];
  const isLoading = false;
  const isError = false;

  const year = month.getFullYear();
  const index = month.getMonth();
  const emptyCells = month.getDay();
  const daysInMonth = new Date(year, index + 1, 0).getDate();
  const today = toDateKey(new Date());

  const changeMonth = (step) => setMonth(new Date(year, index + step, 1));

  return (
    <section className="card">
      <header className="calendar-header">
        <button onClick={() => changeMonth(-1)}>הקודם</button>
        <h2>{month.toLocaleDateString("he-IL", { month: "long", year: "numeric" })}</h2>
        <button onClick={() => changeMonth(1)}>הבא</button>
      </header>

      {isLoading && <p className="status">טוען אירועים...</p>}
      {isError && <p className="status error">שגיאה בטעינת האירועים</p>}

      <div className="grid">
        {WEEK_DAYS.map((name) => (
          <strong key={name}>{name}</strong>
        ))}
        {Array.from({ length: emptyCells }, (_, i) => (
          <span key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const key = toDateKey(new Date(year, index, i + 1));
          return (
            <Day
              key={key}
              number={i + 1}
              isToday={key === today}
              isSelected={key === selectedDate}
              events={events.filter((e) => toDateKey(e.start) === key)}
              onClick={() => onSelect(key)}
            />
          );
        })}
      </div>
    </section>
  );
}
