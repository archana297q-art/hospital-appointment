import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "./Layout";

function Prescription() {
  const [patientName, setPatientName] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [prescription, setPrescription] = useState("");
  const [medicine, setMedicine] = useState("");
  const [nextVisit, setNextVisit] = useState("");
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      patientName,
      doctorId,
      date,
      time,
      prescription,
      medicine,
      nextVisit,
    };

    console.log("Prescription Data:", data);
    alert("Prescription submitted successfully!");
  };

  return (
    <Layout>
      <h2 className="fw-bold mb-4 text-center">Prescription Form</h2>

      {/* Prescription Card */}
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h4 className="fw-bold mb-3 text-primary text-center">
          Write Prescription
        </h4>

        <form onSubmit={handleSubmit}>

          {/* Patient Name */}
          <label className="fw-semibold">Patient Name</label>
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            required
            className="form-control mb-3"
            placeholder="Enter patient full name"
          />

          {/* Select Doctor */}
          <label className="fw-semibold">Select Doctor</label>
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            required
            className="form-select mb-3"
          >
            <option value="">Choose a doctor</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name}
              </option>
            ))}
          </select>

          {/* Date & Time */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="fw-semibold">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="form-control"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="fw-semibold">Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="form-control"
              />
            </div>
          </div>

          {/* Instructions */}
          <label className="fw-semibold">Instructions</label>
          <textarea
            value={prescription}
            onChange={(e) => setPrescription(e.target.value)}
            required
            className="form-control mb-3"
            rows="3"
            placeholder="Write diagnosis or instructions"
          ></textarea>

          {/* Medicine */}
          <label className="fw-semibold">Medicine</label>
          <input
            type="text"
            value={medicine}
            onChange={(e) => setMedicine(e.target.value)}
            required
            className="form-control mb-3"
            placeholder="Medicine name"
          />

          {/* Next Visit */}
          <label className="fw-semibold">Next Visit Date</label>
          <input
            type="date"
            value={nextVisit}
            onChange={(e) => setNextVisit(e.target.value)}
            required
            className="form-control mb-4"
          />

          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-bold"
          >
            Submit Prescription
          </button>
        </form>
      </div>
    </Layout>
  );
}

export default Prescription;
