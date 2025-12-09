import React from "react";

export default function TopNav({ onOpen, query, setQuery }) {
  return (
    <nav className="navbar navbar-light bg-light shadow-sm px-3">
      <div className="container-fluid d-flex align-items-center">
        <button className="btn btn-outline-primary me-3" onClick={onOpen}>
          ☰
        </button>
        <h5 className="mb-0 me-3">Events Dashboard</h5>
        <div className="flex-grow-1">
          <input
            type="search"
            className="form-control"
            placeholder="Search events..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
    </nav>
  );
}
