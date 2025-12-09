import React from "react";
import EventCard from "./EventCard";

export default function EventGrid({ events }) {
  if (!events || events.length === 0)
    return <div className="alert alert-info">No events found.</div>;

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 g-3">
      {events.map((ev) => (
        <div className="col" key={ev.id}>
          <EventCard e={ev} />
        </div>
      ))}
    </div>
  );
}
