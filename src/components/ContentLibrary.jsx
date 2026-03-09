import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaVideo,
  FaFilePdf,
  FaPlus,
  FaPlay,
  FaDownload,
  FaEye,
  FaTimes
} from "react-icons/fa";
import "./contentlibrary.css";

export default function ContentLibrary() {
  const navigate = useNavigate();
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [showPdfPopup, setShowPdfPopup] = useState(false);
  const [videoForm, setVideoForm] = useState({
    title: "",
    description: "",
    category: "",
    file: null
  });
  const [pdfForm, setPdfForm] = useState({
    title: "",
    description: "",
    category: "",
    file: null
  });

  // Mock data - replace with real data from backend
  const [videos, setVideos] = useState([
    {
      id: 1,
      title: "React Fundamentals",
      thumbnail: "https://via.placeholder.com/300x200/6366f1/white?text=React",
      duration: "15:30",
      uploadedDate: "2024-03-01",
      views: 245
    },
    {
      id: 2,
      title: "JavaScript ES6 Features",
      thumbnail: "https://via.placeholder.com/300x200/8b5cf6/white?text=JS",
      duration: "22:45",
      uploadedDate: "2024-02-28",
      views: 189
    },
    {
      id: 3,
      title: "Node.js Backend Development",
      thumbnail: "https://via.placeholder.com/300x200/f59e0b/white?text=Node",
      duration: "18:20",
      uploadedDate: "2024-02-25",
      views: 312
    }
  ]);

  const [pdfs, setPdfs] = useState([
    {
      id: 1,
      title: "Advanced HTML Guide",
      pages: 45,
      uploadedDate: "2024-03-02",
      downloads: 156,
      size: "2.3 MB"
    },
    {
      id: 2,
      title: "CSS Flexbox Cheat Sheet",
      pages: 12,
      uploadedDate: "2024-02-29",
      downloads: 89,
      size: "1.1 MB"
    },
    {
      id: 3,
      title: "JavaScript Best Practices",
      pages: 78,
      uploadedDate: "2024-02-26",
      downloads: 234,
      size: "3.5 MB"
    }
  ]);

  const handleAddVideo = () => {
    setShowVideoPopup(true);
  };

  const handleAddPdf = () => {
    setShowPdfPopup(true);
  };

  const handleVideoClick = (video) => {
    // For now, just alert - implement video player later
    alert(`Playing: ${video.title}`);
  };

  const handlePdfClick = (pdf) => {
    // For now, just alert - implement PDF viewer later
    alert(`Viewing: ${pdf.title}`);
  };

  const handleVideoFormChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "file") {
      setVideoForm(prev => ({ ...prev, file: files[0] }));
    } else {
      setVideoForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleVideoSubmit = (e) => {
    e.preventDefault();
    // Handle video upload here
    alert("Video uploaded successfully!");
    setShowVideoPopup(false);
    setVideoForm({ title: "", description: "", category: "", file: null });
  };

  const handlePdfFormChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "file") {
      setPdfForm(prev => ({ ...prev, file: files[0] }));
    } else {
      setPdfForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handlePdfSubmit = (e) => {
    e.preventDefault();
    // Handle PDF upload here
    alert("PDF uploaded successfully!");
    setShowPdfPopup(false);
    setPdfForm({ title: "", description: "", category: "", file: null });
  };

  return (
    <div className="content-library">
      <div className="library-header">
        <h1>Content Library</h1>
        <p>Manage your uploaded videos and PDFs</p>
      </div>

      {/* Videos Section */}
      <div className="content-section">
        <div className="section-header">
          <div className="section-title">
            <FaVideo className="section-icon" />
            <h2>Videos ({videos.length})</h2>
          </div>
          <button className="add-btn" onClick={handleAddVideo}>
            <FaPlus /> Add Video
          </button>
        </div>

        <div className="content-grid">
          {videos.map((video) => (
            <div
              key={video.id}
              className="content-card video-card"
              onClick={() => handleVideoClick(video)}
            >
              <div className="thumbnail">
                <img src={video.thumbnail} alt={video.title} />
                <div className="play-overlay">
                  <FaPlay />
                </div>
                <div className="duration">{video.duration}</div>
              </div>
              <div className="card-content">
                <h3>{video.title}</h3>
                <div className="card-meta">
                  <span><FaEye /> {video.views} views</span>
                  <span>{video.uploadedDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PDFs Section */}
      <div className="content-section">
        <div className="section-header">
          <div className="section-title">
            <FaFilePdf className="section-icon" />
            <h2>PDFs ({pdfs.length})</h2>
          </div>
          <button className="add-btn" onClick={handleAddPdf}>
            <FaPlus /> Add PDF
          </button>
        </div>

        <div className="content-grid">
          {pdfs.map((pdf) => (
            <div
              key={pdf.id}
              className="content-card pdf-card"
              onClick={() => handlePdfClick(pdf)}
            >
              <div className="pdf-icon">
                <FaFilePdf />
              </div>
              <div className="card-content">
                <h3>{pdf.title}</h3>
                <div className="card-meta">
                  <span>{pdf.pages} pages</span>
                  <span>{pdf.size}</span>
                </div>
                <div className="card-meta">
                  <span><FaDownload /> {pdf.downloads} downloads</span>
                  <span>{pdf.uploadedDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Upload Popup */}
      {showVideoPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <div className="popup-header">
              <h2><FaVideo /> Upload Video</h2>
              <button className="close-btn" onClick={() => setShowVideoPopup(false)}>
                <FaTimes />
              </button>
            </div>
            <form onSubmit={handleVideoSubmit} className="upload-form">
              <div className="form-group">
                <label>Video Title</label>
                <input
                  type="text"
                  name="title"
                  value={videoForm.title}
                  onChange={handleVideoFormChange}
                  placeholder="Enter video title"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={videoForm.description}
                  onChange={handleVideoFormChange}
                  placeholder="Describe your video"
                  rows="4"
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={videoForm.category}
                  onChange={handleVideoFormChange}
                  required
                >
                  <option value="">Select category</option>
                  <option value="web-development">Web Development</option>
                  <option value="javascript">JavaScript</option>
                  <option value="react">React</option>
                  <option value="node-js">Node.js</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Video File</label>
                <input
                  type="file"
                  name="file"
                  onChange={handleVideoFormChange}
                  accept="video/*"
                  required
                />
              </div>
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowVideoPopup(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Upload Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PDF Upload Popup */}
      {showPdfPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <div className="popup-header">
              <h2><FaFilePdf /> Upload PDF</h2>
              <button className="close-btn" onClick={() => setShowPdfPopup(false)}>
                <FaTimes />
              </button>
            </div>
            <form onSubmit={handlePdfSubmit} className="upload-form">
              <div className="form-group">
                <label>PDF Title</label>
                <input
                  type="text"
                  name="title"
                  value={pdfForm.title}
                  onChange={handlePdfFormChange}
                  placeholder="Enter PDF title"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={pdfForm.description}
                  onChange={handlePdfFormChange}
                  placeholder="Describe your PDF"
                  rows="4"
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={pdfForm.category}
                  onChange={handlePdfFormChange}
                  required
                >
                  <option value="">Select category</option>
                  <option value="tutorials">Tutorials</option>
                  <option value="guides">Guides</option>
                  <option value="cheat-sheets">Cheat Sheets</option>
                  <option value="documentation">Documentation</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>PDF File</label>
                <input
                  type="file"
                  name="file"
                  onChange={handlePdfFormChange}
                  accept=".pdf"
                  required
                />
              </div>
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowPdfPopup(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Upload PDF
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
