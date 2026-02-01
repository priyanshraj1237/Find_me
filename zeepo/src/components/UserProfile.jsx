import { useState } from "react";

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    username: "Priyanshu Ranjan",
    email: "priyanshu@example.com",
    phone: "9876543210",
    age: 23,
    gender: "Male",
    language: "English, Hindi",
    country: "India",
    experience: "Fresher",
    skills: ["React", "Node.js", "Python"],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSkillsChange = (e) => {
    setUser({ ...user, skills: e.target.value.split(",") });
  };

  return (
    <div style={styles.container}>
      <h2>User Profile</h2>

      {isEditing ? (
        <>
          <input
            name="username"
            value={user.username}
            onChange={handleChange}
          />
          <input name="email" value={user.email} onChange={handleChange} />
          <input name="phone" value={user.phone} onChange={handleChange} />
          <input name="age" value={user.age} onChange={handleChange} />
          <input name="gender" value={user.gender} onChange={handleChange} />
          <input
            name="language"
            value={user.language}
            onChange={handleChange}
          />
          <input name="country" value={user.country} onChange={handleChange} />
          <input
            name="experience"
            value={user.experience}
            onChange={handleChange}
          />
          <input
            value={user.skills.join(",")}
            onChange={handleSkillsChange}
            placeholder="Skills (comma separated)"
          />

          <button onClick={() => setIsEditing(false)}>Save</button>
        </>
      ) : (
        <>
          <p>
            <b>Name:</b> {user.username}
          </p>
          <p>
            <b>Email:</b> {user.email}
          </p>
          <p>
            <b>Phone:</b> {user.phone}
          </p>
          <p>
            <b>Age:</b> {user.age}
          </p>
          <p>
            <b>Gender:</b> {user.gender}
          </p>
          <p>
            <b>Language:</b> {user.language}
          </p>
          <p>
            <b>Country:</b> {user.country}
          </p>
          <p>
            <b>Experience:</b> {user.experience}
          </p>
          <p>
            <b>Skills:</b> {user.skills.join(", ")}
          </p>

          <button onClick={() => setIsEditing(true)}>Edit Profile</button>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    width: "320px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontFamily: "Arial",
  },
};

export default UserProfile;
