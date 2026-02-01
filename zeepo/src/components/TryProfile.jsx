import React, { useEffect, useState } from "react";
import DPUploader from "../component/DPUploader";
import "../styles/ProfilePage.css";

const ProfilePage = () => {
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    experience: "",
    gender: "",
    age: "",
    role: "",
    skills: "",
    language: "",
    profilePic: null,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  // ===============================
  // Fetch profile from backend
  // ===============================
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:5000/id", {
          method: "GET",
          credentials: "include", // important (JWT in cookies)
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const result = await res.json();
        if (!result.data) {
          throw new Error("No user data in response");
        }
        
        const user = result.data;
        console.log(user);

        setProfileData({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          country: user.country || "",
          experience: user.experience || "",
          gender: user.gender || "",
          age: user.age || "",
          role: user.role || "",
          skills: Array.isArray(user.skills) ? user.skills.join(", ") : "",
          language: Array.isArray(user.language)
            ? user.language.join(", ")
            : "",
          profilePic: user.profilePic || null,
        });
      } catch (error) {
        console.error("Failed to fetch profile", error);
        alert("Failed to load profile. Make sure you're logged in.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // ===============================
  // Handle input changes
  // ===============================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ===============================
  // Handle profile image
  // ===============================
  const handleImageUpload = (image) => {
    setProfileData((prev) => ({
      ...prev,
      profilePic: image,
    }));
  };

  // ===============================
  // Save updated profile
  // ===============================
  const handleSave = async () => {
    const updatedData = {
      ...profileData,
      skills: profileData.skills
        ? profileData.skills.split(",").map((s) => s.trim())
        : [],
      language: profileData.language
        ? profileData.language.split(",").map((l) => l.trim())
        : [],
    };

    try {
      await fetch("http://localhost:5000/api/user/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(updatedData),
      });

      alert("Profile updated successfully!");
      setIsEditing(false);
    } catch (error) {
      console.error("Profile update failed", error);
    }
  };

  if (loading) {
    return <p className="text-center mt-4">Loading profile...</p>;
  }

  return (
    <div className="container mt-4">
      <h2>Profile</h2>

      <div className="card p-3">
        {/* Profile Picture */}
        <DPUploader
          profilePic={profileData.profilePic}
          onUpload={handleImageUpload}
        />

        {isEditing ? (
          <>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={profileData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={profileData.email}
              onChange={handleChange}
              disabled
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={profileData.phone}
              onChange={handleChange}
            />

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={profileData.age}
              onChange={handleChange}
            />

            <input
              type="text"
              name="gender"
              placeholder="Gender"
              value={profileData.gender}
              onChange={handleChange}
            />

            <input
              type="text"
              name="language"
              placeholder="Languages (comma separated)"
              value={profileData.language}
              onChange={handleChange}
            />

            <input
              type="text"
              name="country"
              placeholder="Country"
              value={profileData.country}
              onChange={handleChange}
            />

            <input
              type="text"
              name="experience"
              placeholder="Experience"
              value={profileData.experience}
              onChange={handleChange}
            />

            <input
              type="text"
              name="skills"
              placeholder="Skills (comma separated)"
              value={profileData.skills}
              onChange={handleChange}
            />

            <button className="btn btn-success mt-2" onClick={handleSave}>
              Save
            </button>
          </>
        ) : (
          <>
            <p>
              <strong>Name:</strong> {profileData.name || "—"}
            </p>
            <p>
              <strong>Email:</strong> {profileData.email}
            </p>
            <p>
              <strong>Phone:</strong> {profileData.phone || "—"}
            </p>
            <p>
              <strong>Age:</strong> {profileData.age || "—"}
            </p>
            <p>
              <strong>Gender:</strong> {profileData.gender || "—"}
            </p>
            <p>
              <strong>Language:</strong> {profileData.language || "—"}
            </p>
            <p>
              <strong>Country:</strong> {profileData.country || "—"}
            </p>
            <p>
              <strong>Experience:</strong> {profileData.experience || "—"}
            </p>
            <p>
              <strong>Skills:</strong> {profileData.skills || "—"}
            </p>
            <p>
              <strong>Role:</strong> {profileData.role}
            </p>

            <button
              className="btn btn-primary mt-2"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
