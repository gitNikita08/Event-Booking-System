import React from "react";

export default function Sidebar({ close }) {
  return (
    <div className="p-3 sidebar-content">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="mb-0">Menu</h6>
        <button className="btn btn-sm btn-outline-secondary" onClick={close}>
          ✕
        </button>
      </div>

      <ul className="list-unstyled">
        <li className="mb-2">
          <a href="#" onClick={(e) => e.preventDefault()}>
            Home
          </a>
        </li>
        <li className="mb-2">
          <a href="#" onClick={(e) => e.preventDefault()}>
            My Events
          </a>
        </li>
        <li className="mb-2">
          <a href="#" onClick={(e) => e.preventDefault()}>
            Settings
          </a>
        </li>
      </ul>
    </div>
  );
}
