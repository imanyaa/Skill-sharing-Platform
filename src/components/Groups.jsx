import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Groups.css";
import { FaPlus, FaUsers, FaCrown, FaVideo } from "react-icons/fa";

const Groups = () => {
  const [groups, setGroups] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showZoomForm, setShowZoomForm] = useState(false);

  const [zoomData, setZoomData] = useState({
    topic: "",
    link: "",
    time: ""
  });

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    maxMembers: ""
  });

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/groups");
      setGroups(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCreateGroup = async () => {
    if (
      formData.name &&
      formData.description &&
      formData.category &&
      formData.maxMembers
    ) {
      try {
        const newGroupData = {
          ...formData,
          createdBy: "Current User"
        };
        await axios.post(
          "http://localhost:5000/api/groups/create",
          newGroupData
        );

        alert("Group created successfully");
        setFormData({
          name: "",
          description: "",
          category: "",
          maxMembers: ""
        });
        setShowModal(false);
        fetchGroups();
      } catch (err) {
        console.log(err);
        alert("Failed to create group");
      }
    } else {
      alert("Please fill all fields");
    }
  };

  // ✅ FIXED ZOOM HANDLER (ONLY CHANGE)
  const handleZoomSubmit = async () => {
    if (zoomData.topic && zoomData.link && zoomData.time) {
      try {
        await axios.post("http://localhost:5000/api/live-sessions", {
          title: zoomData.topic,
          zoomLink: zoomData.link,
          description: `Session from ${selectedGroup.name}`,
          date: zoomData.time.split("T")[0],
          time: zoomData.time.split("T")[1],
        });

        alert("Zoom session added successfully ✅");

        setZoomData({ topic: "", link: "", time: "" });
        setShowZoomForm(false);
      } catch (err) {
        console.log(err);
        alert("Failed to save Zoom session ❌");
      }
    } else {
      alert("Fill all Zoom details");
    }
  };

  return (
    <div className="groups-container">
      <div className="groups-header">
        <h1>Groups</h1>
        <button
          className="add-group-btn"
          onClick={() => setShowModal(true)}
        >
          <FaPlus /> Add Group
        </button>
      </div>

      {/* GROUP LIST */}
      <div className="groups-grid">
        {groups.map((group) => (
          <div
            key={group._id}
            className="group-card"
            onClick={() => setSelectedGroup(group)}
          >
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

      {/* GROUP MODAL (NO CHAT) */}
      {selectedGroup && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{selectedGroup.name}</h2>

            <p>{selectedGroup.description}</p>

            <div className="group-details">
              <span>{selectedGroup.category}</span>
              <span>
                <FaUsers /> {selectedGroup.currentMembers}/{selectedGroup.maxMembers}
              </span>
            </div>

            <div className="modal-buttons">
              <button
                className="zoom-btn"
                onClick={() => setShowZoomForm(true)}
              >
                <FaVideo /> Add Zoom
              </button>

              <button
                className="cancel-btn"
                onClick={() => setSelectedGroup(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ZOOM FORM */}
      {showZoomForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add Zoom Meeting</h2>

            <input
              type="text"
              placeholder="Meeting Topic"
              value={zoomData.topic}
              onChange={(e) =>
                setZoomData({ ...zoomData, topic: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Zoom Link"
              value={zoomData.link}
              onChange={(e) =>
                setZoomData({ ...zoomData, link: e.target.value })
              }
            />

            <input
              type="datetime-local"
              value={zoomData.time}
              onChange={(e) =>
                setZoomData({ ...zoomData, time: e.target.value })
              }
            />

            <div className="modal-buttons">
              <button
                className="cancel-btn"
                onClick={() => setShowZoomForm(false)}
              >
                Cancel
              </button>
              <button
                className="create-btn"
                onClick={handleZoomSubmit}
              >
                Add Zoom
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE GROUP MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Create New Group</h2>

            <form className="group-form">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Group name"
              />

              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Description"
              />

              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="">Select category</option>
                <option value="Web Development">Web Dev</option>
                <option value="Data Science">Data Science</option>
                <option value="Design">Design</option>
              </select>

              <input
                type="number"
                name="maxMembers"
                value={formData.maxMembers}
                onChange={handleInputChange}
                placeholder="Max members"
              />
            </form>

            <div className="modal-buttons">
              <button
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="create-btn"
                onClick={handleCreateGroup}
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Groups;