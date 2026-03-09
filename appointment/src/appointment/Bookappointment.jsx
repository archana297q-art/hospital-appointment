import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "./Layout";

function Bookappointment() {
  const [doctors, setDoctors] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Fetch doctors
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then(res => setDoctors(res.data))
      .catch(err => console.log(err));
  }, []);

  // Book button click → auto-select doctor + scroll
  const handleBookClick = (id) => {
    setDoctorId(id);

    // Scroll to booking form
    setTimeout(() => {
      const formSection = document.getElementById("bookingForm");
      if (formSection) {
        formSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const appointment = { patientName, doctorId, date, time };

    axios
      .post("https://jsonplaceholder.typicode.com/posts", appointment)
      .then(() => {
        alert("Appointment booked successfully!");
        setPatientName("");
        setDoctorId("");
        setDate("");
        setTime("");
      })
      .catch(err => console.log(err));
  };

  return (
    <Layout>
      <div className="container py-4" style={{ paddingTop: "80px" }}>

        
        <h2 className="fw-bold text-center mb-4">Available Doctors</h2>

        <div className="row g-4">
          {doctors.map(doc => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={doc.id}>
              <div className="card shadow h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">{doc.name}</h5>
                  <p className="text-muted">{doc.email}</p>

                  <button
                    className="btn btn-primary w-100"
                    onClick={() => handleBookClick(doc.id)}
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        
        <div className="row justify-content-center mt-5" id="bookingForm">
          <div className="col-12 col-md-6 col-lg-5">
            <h2 className="fw-bold text-center mb-3">Book Appointment</h2>

            <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-white">

              <label className="fw-semibold">Patient Name</label>
              <input
                type="text"
                className="form-control mb-3"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                required
              />

              <label className="fw-semibold">Select Doctor</label>
              <select
                className="form-select mb-3"
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                required
              >
                <option value="" disabled>-- Choose Doctor --</option>
                {doctors.map(doc => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name}
                  </option>
                ))}
              </select>

              <label className="fw-semibold">Date</label>
              <input
                type="date"
                className="form-control mb-3"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />

              <label className="fw-semibold">Time</label>
              <input
                type="time"
                className="form-control mb-4"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />

              <button type="submit" className="btn btn-primary w-100 py-2">
                Book Appointment
              </button>

            </form>
          </div>
        </div>

      </div>
    </Layout>
  );
}

export default Bookappointment;
