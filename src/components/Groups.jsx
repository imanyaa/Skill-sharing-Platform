import React, { useState } from "react";
import "./Groups.css";
import { FaPlus, FaUsers, FaCrown } from "react-icons/fa";

const Groups = () => {
  const [groups, setGroups] = useState([
    {
      id: 1,
      name: "React Developers",
      description: "A group for sharing React.js skills and projects.",
      category: "Web Development",
      maxMembers: 50,
      currentMembers: 25,
      createdBy: "Admin"
    },
    {
      id: 2,
      name: "Data Science Enthusiasts",
      description: "Discuss machine learning, AI, and data analysis techniques.",
      category: "Data Science",
      maxMembers: 30,
      currentMembers: 18,
      createdBy: "User1"
    },
    {
      id: 3,
      name: "UI/UX Designers",
      description: "Share design tips, tools, and portfolio feedback.",
      category: "Design",
      maxMembers: 40,
      currentMembers: 32,
      createdBy: "DesignerX"
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    maxMembers: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCreateGroup = () => {
    if (formData.name && formData.description && formData.category && formData.maxMembers) {
      const newGroup = {
        id: groups.length + 1,
        ...formData,
        currentMembers: 1, // Creator is a member
        createdBy: "Current User" // In real app, get from auth
      };
      setGroups([...groups, newGroup]);
      setFormData({ name: "", description: "", category: "", maxMembers: "" });
      setShowModal(false);
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="groups-container">
      <div className="groups-header">
        <h1>Groups</h1>
        <button className="add-group-btn" onClick={() => setShowModal(true)}>
          <FaPlus /> Add Group
        </button>
      </div>

      <div className="groups-grid">
        {groups.map((group) => (
          <div key={group.id} className="group-card">
            <div className="group-header">
              <FaUsers className="group-icon" />
              <h3>{group.name}</h3>
            </div>
            <p className="group-description">{group.description}</p>
            <div className="group-details">
              <span className="category">{group.category}</span>
              <span className="members">
                <FaUsers /> {group.currentMembers}/{group.maxMembers}
              </span>
            </div>
            <div className="group-footer">
              <span>Created by: {group.createdBy}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Create New Group</h2>
            <form className="group-form">
              <div className="form-group">
                <label>Group Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter group name"
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the group"
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  <option value="">Select category</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Design">Design</option>
                  <option value="Mobile Development">Mobile Development</option>
                  <option value="DevOps">DevOps</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Max Members</label>
                <input
                  type="number"
                  name="maxMembers"
                  value={formData.maxMembers}
                  onChange={handleInputChange}
                  placeholder="Maximum number of members"
                  min="1"
                />
              </div>
            </form>
            <div className="modal-buttons">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="create-btn" onClick={handleCreateGroup}>
                Create Group
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Groups;
