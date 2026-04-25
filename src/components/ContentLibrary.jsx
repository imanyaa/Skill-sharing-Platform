import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaPlus,
  FaPlay,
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
      alert("Select file");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/videos/upload",
        formData
      );

      alert("Uploaded");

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
    }
  };

  return (
    <div className="content-library">

      <div className="library-header">
        <h1>Content Library</h1>
      </div>

      <button className="add-btn" onClick={() => setShowVideoPopup(true)}>
        <FaPlus /> Add Content
      </button>

      {/* ================= GRID ================= */}
      <div className="content-grid">

        {videos.map((video) => {

          const videoUrl = video.videoUrl; // ✅ FIXED (Cloudinary URL)
          const isPdf =
            video.contentType === "pdf" ||
            (videoUrl && videoUrl.toLowerCase().endsWith(".pdf"));

          return (
            <div
              key={video._id}
              className="content-card"
              onClick={() => setSelectedVideo(video)}
            >

              {isPdf ? (
                <div className="pdf-card">
                  <FaFilePdf className="pdf-icon" />
                  <h3>{video.title}</h3>
                </div>
              ) : (
                <div className="video-card">

                  {/* ✅ AUTO THUMBNAIL */}
                  <div className="thumbnail">
                    <video
                      src={videoUrl}
                      muted
                      preload="metadata"
                      playsInline
                    />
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

      {/* ================= VIDEO PLAYER ================= */}
      {selectedVideo && (

        <div className="popup-overlay">

          <div className="popup-content">

            <button
              className="close-btn"
              onClick={() => setSelectedVideo(null)}
            >
              <FaTimes />
            </button>

            {selectedVideo.contentType === "pdf" ||
            (selectedVideo.videoUrl &&
              selectedVideo.videoUrl.toLowerCase().endsWith(".pdf")) ? (
              <object
                data={selectedVideo.videoUrl} // ✅ FIXED
                type="application/pdf"
                width="100%"
                height="500"
              />
            ) : (
              <video
                src={selectedVideo.videoUrl} // ✅ FIXED
                controls
                autoPlay
                className="main-video"
              />
            )}

            <h3>{selectedVideo.title}</h3>
            <p>{selectedVideo.description}</p>

          </div>

        </div>

      )}

      {/* ================= UPLOAD MODAL ================= */}
      {showVideoPopup && (

        <div className="popup-overlay">

          <div className="popup-content">

            <h2>Upload Content</h2>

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

              <button type="submit">Upload</button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}