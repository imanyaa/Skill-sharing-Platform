import React, { useState } from "react";
import "./cetificates.css";
import { FaPlus, FaCertificate, FaCalendarAlt, FaBuilding } from "react-icons/fa";

const Cetificates = () => {
  const [certificates, setCertificates] = useState([
    {
      id: 1,
      title: "React Developer Certification",
      organization: "Meta",
      issueDate: "2023-06-15",
      expiryDate: "2026-06-15",
      description: "Professional certification for React.js development skills",
      skills: ["React", "JavaScript", "Frontend Development"],
      certificateUrl: "https://example.com/cert1"
    },
    {
      id: 2,
      title: "AWS Cloud Practitioner",
      organization: "Amazon Web Services",
      issueDate: "2023-08-20",
      expiryDate: "2026-08-20",
      description: "Foundational knowledge of AWS Cloud concepts",
      skills: ["AWS", "Cloud Computing", "Infrastructure"],
      certificateUrl: "https://example.com/cert2"
    },
    {
      id: 3,
      title: "Data Science Professional",
      organization: "IBM",
      issueDate: "2023-04-10",
      expiryDate: "2026-04-10",
      description: "Comprehensive data science and machine learning certification",
      skills: ["Python", "Machine Learning", "Data Analysis"],
      certificateUrl: "https://example.com/cert3"
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    organization: "",
    issueDate: "",
    expiryDate: "",
    description: "",
    skills: "",
    certificateUrl: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCreateCertificate = () => {
    if (formData.title && formData.organization && formData.issueDate && formData.description) {
      const newCertificate = {
        id: certificates.length + 1,
        ...formData,
        skills: formData.skills.split(",").map(skill => skill.trim())
      };
      setCertificates([...certificates, newCertificate]);
      setFormData({
        title: "",
        organization: "",
        issueDate: "",
        expiryDate: "",
        description: "",
        skills: "",
        certificateUrl: ""
      });
      setShowModal(false);
    } else {
      alert("Please fill all required fields");
    }
  };

  return (
    <div className="certificates-container">
      <div className="certificates-header">
        <h1>Certificates</h1>
        <button className="add-certificate-btn" onClick={() => setShowModal(true)}>
          <FaPlus /> Add Certificate
        </button>
      </div>

      <div className="certificates-grid">
        {certificates.map((cert) => (
          <div key={cert.id} className="certificate-card">
            <div className="certificate-header">
              <FaCertificate className="certificate-icon" />
              <h3>{cert.title}</h3>
            </div>
            <div className="certificate-org">
              <FaBuilding /> {cert.organization}
            </div>
            <p className="certificate-description">{cert.description}</p>
            <div className="certificate-dates">
              <div className="date-item">
                <FaCalendarAlt /> Issued: {new Date(cert.issueDate).toLocaleDateString()}
              </div>
              {cert.expiryDate && (
                <div className="date-item">
                  <FaCalendarAlt /> Expires: {new Date(cert.expiryDate).toLocaleDateString()}
                </div>
              )}
            </div>
            <div className="certificate-skills">
              {cert.skills.map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
            {cert.certificateUrl && (
              <div className="certificate-footer">
                <a href={cert.certificateUrl} target="_blank" rel="noopener noreferrer" className="view-cert-btn">
                  View Certificate
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add New Certificate</h2>
            <form className="certificate-form">
              <div className="form-group">
                <label>Certificate Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter certificate title"
                  required
                />
              </div>
              <div className="form-group">
                <label>Issuing Organization *</label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleInputChange}
                  placeholder="Enter organization name"
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Issue Date *</label>
                  <input
                    type="date"
                    name="issueDate"
                    value={formData.issueDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="date"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the certificate"
                  rows="3"
                  required
                />
              </div>
              <div className="form-group">
                <label>Skills (comma-separated)</label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleInputChange}
                  placeholder="e.g., React, JavaScript, Web Development"
                />
              </div>
              <div className="form-group">
                <label>Certificate URL</label>
                <input
                  type="url"
                  name="certificateUrl"
                  value={formData.certificateUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/certificate"
                />
              </div>
            </form>
            <div className="modal-buttons">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="create-btn" onClick={handleCreateCertificate}>
                Add Certificate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cetificates;
