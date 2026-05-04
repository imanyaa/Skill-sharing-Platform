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

  /* ================= FETCH VIDEOS ================= */

  useEffect(() => {

    fetchVideos();

  }, []);

  const fetchVideos = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/videos"
      );

      console.log(res.data);

      setVideos(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  /* ================= HANDLE FORM ================= */

  const handleVideoFormChange = (e) => {

    const { name, value, files } = e.target;

    if (name === "file") {

      const file = files[0];

      let contentType = "video";

      if (
        file &&
        file.type === "application/pdf"
      ) {

        contentType = "pdf";

      }

      setVideoForm({

        ...videoForm,

        file,
        contentType

      });

    } else {

      setVideoForm({

        ...videoForm,

        [name]: value

      });

    }

  };

  /* ================= UPLOAD ================= */

  const handleVideoSubmit = async (e) => {

    e.preventDefault();

    if (!videoForm.file) {

      alert("Select file");

      return;

    }

    const formData = new FormData();

    formData.append("title", videoForm.title);

    formData.append(
      "description",
      videoForm.description
    );

    formData.append(
      "contentType",
      videoForm.contentType
    );

    formData.append(
      "video",
      videoForm.file
    );

    try {

      await axios.post(

        "http://localhost:5000/api/videos/upload",

        formData,

        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }

      );

      alert("✅ Uploaded Successfully");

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

      alert("❌ Upload Failed");

    }

  };

  return (

    <div className="content-library">

      {/* HEADER */}

      <div className="library-header">

        <div>

          <h1>
            Content Library
          </h1>

          <p>
            Upload and manage learning content
          </p>

        </div>

        <button
          className="add-btn"
          onClick={() => setShowVideoPopup(true)}
        >
          <FaPlus />
        </button>

      </div>

      {/* GRID */}

      <div className="content-grid">

        {videos.map((video) => {

          const videoUrl = video.videoUrl;

          const isPdf =

            video.contentType === "pdf" ||

            (
              videoUrl &&
              videoUrl.toLowerCase().endsWith(".pdf")
            );

          return (

            <div
              key={video._id}
              className="content-card"
              onClick={() => setSelectedVideo(video)}
            >

              {isPdf ? (

                <div className="pdf-card">

                  <FaFilePdf className="pdf-icon" />

                  <h3>
                    {video.title}
                  </h3>

                </div>

              ) : (

                <div className="video-card">

                  {/* THUMBNAIL */}

                  <div className="thumbnail">

                    <video
                      src={videoUrl}
                      muted
                      controls
                      preload="metadata"
                      playsInline
                      className="thumbnail-video"
                    />

                    <div className="play-overlay">

                      <FaPlay />

                    </div>

                  </div>

                  <h3>
                    {video.title}
                  </h3>

                </div>

              )}

            </div>

          );

        })}

      </div>

      {/* VIEW CONTENT */}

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

            (
              selectedVideo.videoUrl &&
              selectedVideo.videoUrl
                .toLowerCase()
                .endsWith(".pdf")
            ) ? (

              <object
                data={selectedVideo.videoUrl}
                type="application/pdf"
                width="100%"
                height="600"
              />

            ) : (

              <video
                src={selectedVideo.videoUrl}
                controls
                autoPlay
                className="main-video"
              />

            )}

            <h3>
              {selectedVideo.title}
            </h3>

            <p>
              {selectedVideo.description}
            </p>

          </div>

        </div>

      )}

      {/* UPLOAD MODAL */}

      {showVideoPopup && (

        <div className="popup-overlay">

          <div className="upload-popup">

            <button
              className="close-btn"
              onClick={() => setShowVideoPopup(false)}
            >
              <FaTimes />
            </button>

            <h2>
              Upload Content
            </h2>

            <form onSubmit={handleVideoSubmit}>

              <input
                type="text"
                name="title"
                placeholder="Content Title"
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