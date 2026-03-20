import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaVideo,
  FaPlus,
  FaPlay,
  FaEye,
  FaTimes
} from "react-icons/fa";
import "./contentlibrary.css";

export default function ContentLibrary() {

  const [videos, setVideos] = useState([]);
  const [showVideoPopup, setShowVideoPopup] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const [videoForm, setVideoForm] = useState({
    title: "",
    description: "",
    category: "",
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
      setVideoForm({ ...videoForm, file: files[0] });
    } else {
      setVideoForm({ ...videoForm, [name]: value });
    }

  };

  const handleVideoSubmit = async (e) => {

    e.preventDefault();

    const formData = new FormData();

    formData.append("title", videoForm.title);
    formData.append("description", videoForm.description);
    formData.append("video", videoForm.file);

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
        category: "",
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
        <FaPlus /> Add Video
      </button>

      <div className="content-grid">

        {videos.map((video) => (

          <div
            key={video._id}
            className="content-card"
            onClick={() => setSelectedVideo(video)}
          >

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

        ))}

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

            <video width="100%" controls autoPlay>

              <source
                src={`http://localhost:5000/${selectedVideo.videoUrl}`}
                type="video/mp4"
              />

            </video>

            <h3>{selectedVideo.title}</h3>
            <p>{selectedVideo.description}</p>

          </div>

        </div>

      )}

      {showVideoPopup && (

        <div className="popup-overlay">

          <div className="popup-content">

            <h2>Upload Video</h2>

            <form onSubmit={handleVideoSubmit}>

              <input
                type="text"
                name="title"
                placeholder="Video Title"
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
                accept="video/*"
                onChange={handleVideoFormChange}
                required
              />

              <button type="submit">
                Upload Video
              </button>

            </form>

          </div>

        </div>

      )}

    </div>

  );

}