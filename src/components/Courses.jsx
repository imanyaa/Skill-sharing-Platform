import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Courses.css"; // ✅ FIXED (same folder)

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses");
      setCourses(res.data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="courses-container">

      {courses.length === 0 ? (
        <h3 className="empty-text">No courses available</h3>
      ) : (
        <div className="courses-grid">
          {courses.map((course) => (
            <div className="course-card" key={course._id}>

              {course.videos?.length > 0 && (
                <video
                  src={course.videos[0].url}
                  controls
                  className="course-video"
                />
              )}

              <h3>{course.title}</h3>
              <p>{course.description}</p>

              <span>{course.videos?.length || 0} videos</span>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Courses;