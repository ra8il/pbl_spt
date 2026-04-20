import React, { useState } from "react";
import "./NotesUpload.css";

const NotesUpload = () => {
  const [files, setFiles] = useState([]);
  const [schedule, setSchedule] = useState(false);

  const handleFiles = (incoming) => {
    const newFiles = Array.from(incoming).map((file) => ({
      file,
      title: file.name.replace(/\.[^/.]+$/, ""),
      tags: ["notes", "study"], // fake auto-tags
    }));

    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  return (
    <div className="upload-wrapper">
      <div className="upload-card">
        <h2 className="upload-title">Upload Notes</h2>

        {/* DRAG DROP */}
        <div
          className="drop-zone"
          onDrop={(e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
          }}
          onDragOver={(e) => e.preventDefault()}
        >
          <p>Drag & Drop files here</p>
          <span>or</span>

          <label className="browse-btn">
            Select Files
            <input
              type="file"
              multiple
              hidden
              onChange={(e) => handleFiles(e.target.files)}
            />
          </label>
        </div>

        {/* FILE LIST */}
        {files.length > 0 && (
          <div className="file-list">
            {files.map((item, index) => (
              <div key={index} className="file-card">
                <input
                  value={item.title}
                  onChange={(e) => {
                    const updated = [...files];
                    updated[index].title = e.target.value;
                    setFiles(updated);
                  }}
                  className="file-title"
                />

                <div className="tag-container">
                  {item.tags.map((tag, i) => (
                    <span key={i} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="file-actions">
                  <button>Preview</button>
                  <button>Convert</button>
                  <button onClick={() => removeFile(index)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* METADATA */}
        <div className="meta-section">
          <select>
            <option>Select Subject</option>
            <option>Math</option>
            <option>Science</option>
          </select>

          <select>
            <option>Select Class</option>
            <option>Class 10</option>
            <option>Class 11</option>
          </select>
        </div>

        {/* PRIVACY */}
        <div className="toggle-row">
          <span>Private</span>
          <div className="toggle">
            <div className="knob"></div>
          </div>
        </div>

        {/* SCHEDULE */}
        <div className="toggle-row">
          <span>Schedule Upload</span>
          <div
            className={`toggle ${schedule ? "active" : ""}`}
            onClick={() => setSchedule(!schedule)}
          >
            <div className="knob"></div>
          </div>
        </div>

        {schedule && <input type="datetime-local" className="schedule-input" />}

        {/* SUBMIT */}
        <button className="upload-btn">Upload Notes</button>
      </div>
    </div>
  );
};

export default NotesUpload;
