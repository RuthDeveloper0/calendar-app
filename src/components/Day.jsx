export default function Day({ number, isToday, isSelected, events, onClick }) {
  const className = ["day", isToday && "today", isSelected && "selected"].filter(Boolean).join(" ");

  return (
    <button className={className} onClick={onClick}>
      <span>{number}</span>
      {events.map((event) => (
        <span key={event._id} className="event">
          {event.title}
        </span>
      ))}
    </button>
  );
}
