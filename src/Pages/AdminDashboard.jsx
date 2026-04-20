import React, { useState } from "react";
import "./AdminDashboard.css";

const initialUsers = [
  { id: "STU-1021", name: "Aarav Sharma", role: "Student" },
  { id: "TCH-8891", name: "Dr. Mehta", role: "Teacher" },
  { id: "STU-1044", name: "Riya Verma", role: "Student" },
];

const AdminDashboard = () => {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", role: "Student" });

  /* 🔍 FILTER */
  const filteredUsers = users.filter((u) => {
    return (
      u.name.toLowerCase().includes(search.toLowerCase()) &&
      (roleFilter === "All" || u.role === roleFilter)
    );
  });

  /* 🆔 GENERATE ID */
  const generateID = (role) => {
    const prefix = role === "Student" ? "STU" : "TCH";
    return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
  };

  /* ➕ ADD USER */
  const addUser = () => {
    const id = generateID(newUser.role);
    setUsers([...users, { ...newUser, id }]);
    setNewUser({ name: "", role: "Student" });
    setShowModal(false);
  };

  /* ❌ DELETE (WITH CONFIRM) */
  const deleteUser = (id) => {
    const confirm = window.confirm(
      "⚠️ This is a sensitive action. Requires admin approval.\nProceed?",
    );
    if (confirm) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="admin-dashboard">
      {/* HEADER */}
      <div className="admin-header">
        <h2>Admin Control Center</h2>
        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Add User
        </button>
      </div>

      {/* STATS */}
      <div className="admin-stats">
        <div className="stat-card">
          <h3>{users.length}</h3>
          <p>Total Users</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter((u) => u.role === "Student").length}</h3>
          <p>Students</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter((u) => u.role === "Teacher").length}</h3>
          <p>Teachers</p>
        </div>
      </div>

      {/* CONTROLS */}
      <div className="admin-controls">
        <input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setRoleFilter(e.target.value)}>
          <option>All</option>
          <option>Student</option>
          <option>Teacher</option>
        </select>
      </div>

      {/* USER LIST */}
      <div className="user-grid">
        {filteredUsers.map((user) => (
          <div className="user-card" key={user.id}>
            <div className="user-top">
              <h3>{user.name}</h3>
              <span>{user.role}</span>
            </div>

            <p className="user-id">{user.id}</p>

            <div className="user-actions">
              <button className="view">View</button>
              <button className="msg">Message</button>
              <button className="danger" onClick={() => deleteUser(user.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add New User</h3>

            <input
              placeholder="Full Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            />

            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            >
              <option>Student</option>
              <option>Teacher</option>
            </select>

            <div className="modal-actions">
              <button onClick={addUser}>Create</button>
              <button onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
