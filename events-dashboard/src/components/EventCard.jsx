import React from "react";

export default function EventCard({ e }) {
  return (
    <div className="card h-100 shadow-sm">
      <div
        style={{
          height: 160,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={e.image}
          alt={e.name}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "cover" }}
        />
      </div>
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{e.name}</h6>
        <p className="text-muted small mb-2">Date: {e.date}</p>
      </div>
    </div>
  );
}
