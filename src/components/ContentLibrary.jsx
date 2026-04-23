import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaVideo,
  FaPlus,
  FaPlay,
  FaEye,
  FaTimes,
  FaFilePdf
} from "react-icons/fa";
import "./contentlibrary.css";

export default function ContentLibrary() {

  const [videos, setVideos] = useState([]);
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const [videoForm, setVideoForm] = useState({
    title: "",
    description: "",
    contentType: "video",
    file: null
  });

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {

    try {

      const res = await axios.get("http://localhost:5000/api/videos");
      setVideos(res.data);

    } catch (err) {
      console.log(err);
    }

  };

  const handleVideoFormChange = (e) => {

    const { name, value, files } = e.target;

    if (name === "file") {
      const file = files[0];
      let contentType = "video";
      if (file && file.type === "application/pdf") {
        contentType = "pdf";
      }
      setVideoForm({ ...videoForm, file, contentType });
    } else {
      setVideoForm({ ...videoForm, [name]: value });
    }

  };

  const handleVideoSubmit = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append("title", videoForm.title);
    formData.append("description", videoForm.description);
    formData.append("contentType", videoForm.contentType);
    formData.append("video", videoForm.file);

    if (!videoForm.file) {
      alert("Please select a video or PDF file.");
      return;
    }

    if (!["video", "pdf"].includes(videoForm.contentType)) {
      alert("Only video and PDF are supported.");
      return;
    }

    try {

      await axios.post(
        "http://localhost:5000/api/videos/upload",
        formData
      );

      alert("Video uploaded successfully");

      setShowVideoPopup(false);

      setVideoForm({
        title: "",
        description: "",
        contentType: "video",
        file: null
      });

      fetchVideos();

    } catch (err) {

      console.log(err);
      alert("Upload failed");

    }

  };

  return (

    <div className="content-library">

      <div className="library-header">
        <h1>Content Library</h1>
      </div>

      <button
        className="add-btn"
        onClick={() => setShowVideoPopup(true)}
      >
        <FaPlus /> Add Content
      </button>

      <div className="content-grid">

        {videos.map((video) => {
          const isPdf = video.contentType === "pdf" || (video.videoUrl && video.videoUrl.toLowerCase().endsWith(".pdf"));

          return (
            <div
              key={video._id}
              className="content-card"
              onClick={() => setSelectedVideo(video)}
            >
              {isPdf ? (
                <div className="pdf-card">
                  <FaFilePdf className="pdf-icon" />
                  <div className="card-content">
                    <h3>{video.title}</h3>
                    <div className="card-meta">
                      <span>PDF</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="video-card">
                  <div className="thumbnail">
                    <video width="100%" height="200" preload="metadata">
                      <source
                        src={`http://localhost:5000/${video.videoUrl}`}
                        type="video/mp4"
                      />
                    </video>
                    <div className="play-overlay">
                      <FaPlay />
                    </div>
                  </div>
                  <h3>{video.title}</h3>
                </div>
              )}
            </div>
          );
        })}

      </div>

      {selectedVideo && (

        <div className="popup-overlay">

          <div className="popup-content">

            <button
              className="close-btn"
              onClick={() => setSelectedVideo(null)}
            >
              <FaTimes />
            </button>

            {selectedVideo.contentType === "pdf" || (selectedVideo.videoUrl && selectedVideo.videoUrl.toLowerCase().endsWith(".pdf")) ? (
              <div>
                <object
                  data={`http://localhost:5000/${selectedVideo.videoUrl}`}
                  type="application/pdf"
                  width="100%"
                  height="500"
                >
                  <p>
                    Your browser does not support PDF viewing. 
                    <a href={`http://localhost:5000/${selectedVideo.videoUrl}`} target="_blank" rel="noopener noreferrer">
                      Open PDF
                    </a>
                  </p>
                </object>
              </div>
            ) : (
              <video width="100%" controls autoPlay>
                <source
                  src={`http://localhost:5000/${selectedVideo.videoUrl}`}
                  type="video/mp4"
                />
              </video>
            )}

            <h3>{selectedVideo.title}</h3>
            <p>{selectedVideo.description}</p>

          </div>

        </div>

      )}

      {showVideoPopup && (

        <div className="popup-overlay">

          <div className="popup-content">

            <h2>Upload Content (Video or PDF)</h2>

            <form onSubmit={handleVideoSubmit}>

              <input
                type="text"
                name="title"
                placeholder="Title"
                value={videoForm.title}
                onChange={handleVideoFormChange}
                required
              />

              <textarea
                name="description"
                placeholder="Description"
                value={videoForm.description}
                onChange={handleVideoFormChange}
              />

              <input
                type="file"
                name="file"
                accept="video/*,application/pdf"
                onChange={handleVideoFormChange}
                required
              />

              <button type="submit">
                Upload Content
              </button>

            </form>

          </div>

        </div>

      )}

    </div>

  );

}