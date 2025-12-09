import React, { useState, useEffect } from "react";

export default function EventForm({ onAdd, closeSidebar }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    // cleanup object URL on unmount or file change
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) {
      setFile(null);
      setPreview("");
      return;
    }
    setFile(f);
    const url = URL.createObjectURL(f);
    setPreview(url);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !date) return alert("Please provide name and date");
    const imageUrl = preview || "https://picsum.photos/seed/default/600/400";
    onAdd({ name: name.trim(), date, image: imageUrl });
    // reset form
    setName("");
    setDate("");
    setFile(null);
    if (preview) {
      URL.revokeObjectURL(preview);
      setPreview("");
    }
    if (closeSidebar) closeSidebar();
  };

  return (
    <div className="card shadow-sm p-3">
      <h6>Add Event</h6>
      <form onSubmit={submit}>
        <div className="mb-2">
          <input
            className="form-control"
            placeholder="Event name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-2">
          <input
            className="form-control"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="mb-2">
          <input
            className="form-control"
            type="file"
            accept="image/*"
            onChange={handleFile}
          />
        </div>

        {preview && (
          <div className="mb-2">
            <img
              src={preview}
              alt="preview"
              style={{ maxWidth: "100%", height: 120, objectFit: "cover" }}
            />
          </div>
        )}

        <div className="d-flex justify-content-end">
          <button type="submit" className="btn btn-primary">
            Create
          </button>
        </div>
      </form>
    </div>
  );
}
