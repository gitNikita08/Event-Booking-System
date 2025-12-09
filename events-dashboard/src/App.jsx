import TopNav from "./components/TopNav";
import Sidebar from "./components/Sidebar";
import EventForm from "./components/EventForm";
import EventGrid from "./components/EventGrid";
import { useEffect, useState } from "react";

// Simple sample events
const SAMPLE_EVENTS = [
  {
    id: 1,
    name: "Community Meetup",
    date: "2025-11-10",
    image: "https://picsum.photos/seed/e1/600/400",
  },
  {
    id: 1,
    name: "Hackathon",
    date: "2025-11-10",
    image: "https://picsum.photos/seed/e2/600/400",
  },
];

export default function App() {
  const [events, setEvents] = useState(() => {
    // try load from localStorage (optional persistence)
    try {
      const raw = localStorage.getItem("events");
      return raw ? JSON.parse(raw) : SAMPLE_EVENTS;
    } catch {
      return SAMPLE_EVENTS;
    }
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState("");

  // persist events to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem("events", JSON.stringify(events));
    // eslint-disable-next-line no-empty
    } catch {}
  }, [events]);

  const addEvent = (ev) => {
    // expect ev = {name, date, image} where image is a URL (object URL or hosted)
    const newEvent = { ...ev, id: Date.now() };
    setEvents((s) => [newEvent, ...s]);
  };

  const filtered = events.filter((e) =>
    e.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="app-container">
      <TopNav
        onOpen={() => setSidebarOpen(true)}
        query={query}
        setQuery={setQuery}
      />

      <div className="d-flex">
        <aside className={`left-sidebar ${sidebarOpen ? "open" : ""}`}>
          <Sidebar close={() => setSidebarOpen(false)} />
        </aside>

        {sidebarOpen && (
          <div
            className="left-sidebar-backdrop"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="content p-4 flex-grow-1">
          <div className="row g-3">
            <div className="col-12 col-md-4">
              <EventForm
                onAdd={addEvent}
                closeSidebar={() => setSidebarOpen(false)}
              />
            </div>

            <div className="col-12 col-md-8">
              <EventGrid events={filtered} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
