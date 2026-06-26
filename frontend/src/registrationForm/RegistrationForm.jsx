import React, { useState } from "react";
import axios from "axios";
import "./registrationForm.css";

const RegistrationForm = () => {
  const [name, setName] = useState("");
  const [rollno, setRollno] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [mobno, setMobno] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState("");

  const [students, setStudents] = useState([]);
  const [showStudents, setShowStudents] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/student", {
        name,
        rollno,
        dob,
        gender,
        mobno,
        email,
        dept,
      });

      const res = await axios.get(
        "http://localhost:5000/getallstudents"
      );

      setStudents(res.data.data);
      setShowStudents(true);

      setName("");
      setRollno("");
      setDob("");
      setGender("");
      setMobno("");
      setEmail("");
      setDept("");

      alert("Student Registered Successfully");
    } catch (err) {
      console.log(err);
    }
  };

  if (showStudents) {
    return (
      <div className="container">
        

        <div className="card-container">
          {students
            .filter((student) => student.name)
            .map((student) => (
              <div className="card" key={student._id}>
                <h2>{student.name}</h2>

                <p><b>Roll No :</b> {student.rollno}</p>
                <p><b>DOB :</b> {student.dob}</p>
                <p><b>Gender :</b> {student.gender}</p>
                <p><b>Mobile :</b> {student.mobno}</p>
                <p><b>Email :</b> {student.email}</p>
                <p><b>Department :</b> {student.dept}</p>
              </div>
            ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <h1>Student Registration Form</h1>

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={rollno}
          onChange={(e) => setRollno(e.target.value)}
          required
        />

        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Gender"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Mobile Number"
          value={mobno}
          onChange={(e) => setMobno(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Department"
          value={dept}
          onChange={(e) => setDept(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegistrationForm;