import React, { useState } from "react";
import "./Profile.css";
import profileImg from "../../assets/sidjn-icon.jpeg";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "Siddhansh Jain",
    username: "siddhanshjain",
    about: "Computer Science student passionate about Web Development.",
    education: "BCA - TMU",
    verified: true,
    profilePic: profileImg,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "username" || name === "education") {
      setShowWarning(true);
    }

    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleLockedClick = () => {
    if (isEditing) {
      setShowModal(true);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    setShowWarning(false);
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        {/* HEADER */}
        <div className="profile-header">
          <div className="profile-pic">
            <img src={profile.profilePic} alt="" />
            {isEditing && <button className="edit-pic">✏️</button>}
          </div>

          <div className="profile-info">
            <h2>
              {profile.fullName}
              {profile.verified && <span className="verified-badge">✔</span>}
            </h2>
            <p>@{profile.username}</p>

            {!profile.verified && (
              <button className="verify-btn">Request Verification</button>
            )}
          </div>
        </div>

        {/* INLINE WARNING */}
        {showWarning && (
          <div className="warning-box">
            ⚠️ Changing profile details may affect verification status.
          </div>
        )}

        {/* BODY */}
        <div className="profile-body">
          {/* FULL NAME (LOCKED CLICK DETECT) */}
          <div className="field" onClick={handleLockedClick}>
            <label>Full Name</label>
            <input value={profile.fullName} disabled />
            <span className="locked">🔒 Verified</span>
          </div>

          {/* USERNAME */}
          <div className="field">
            <label>Username</label>
            <input
              name="username"
              value={profile.username}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          {/* ABOUT */}
          <div className="field">
            <label>About</label>
            <textarea
              name="about"
              value={profile.about}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          {/* EDUCATION */}
          <div className="field">
            <label>Education</label>
            <input
              name="education"
              value={profile.education}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
        </div>

        {/* ACTIONS */}
        <div className="profile-actions">
          {!isEditing ? (
            <button className="primary" onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
          ) : (
            <>
              <button
                className="secondary"
                onClick={() => {
                  setIsEditing(false);
                  setShowWarning(false);
                }}
              >
                Cancel
              </button>

              <button className="primary" onClick={handleSave}>
                Save Changes
              </button>
            </>
          )}
        </div>
      </div>

      {/* 🔥 MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>⚠️ Restricted Field</h3>
            <p>
              Changing your Full Name may cause you to lose your verification
              badge and require re-verification by admins.
            </p>

            <button onClick={() => setShowModal(false)}>Got it</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
