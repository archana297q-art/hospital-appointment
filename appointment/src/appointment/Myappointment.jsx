import { useEffect, useState } from "react";
import Layout from "./Layout";

export default function MyAppointment() {
  const [appointments, setAppointments] = useState([]);

  // ---- GET API (Load appointments) ----
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users") // sample API
      .then(res => res.json())
      .then(data => {
        const formatted = data.slice(0, 3).map((item, index) => ({
          id: item.id,
          doctor: ["Dr. Kumar", "Dr. Priya", "Dr. Ravi"][index],
          patient: item.name.split(" ")[0],
          date: ["2025-01-12", "2025-01-15", "2025-01-20"][index]
        }));
        setAppointments(formatted);
      });
  }, []);

  // ---- DELETE API ----
  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure to cancel?")) return;

    await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    });

    // Remove from UI
    setAppointments(prev => prev.filter(item => item.id !== id));
  };

  return (
    <Layout>
      <div style={styles.container}>
        <h2 style={styles.heading}>My Appointments</h2>

        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th>Doctor</th>
              <th>Patient</th>
              <th>Date</th>
              <th>Cancel</th>
              <th>Completed</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map(a => (
              <tr key={a.id} style={styles.row}>
                <td>{a.doctor}</td>
                <td>{a.patient}</td>
                <td>{a.date}</td>
                <td>
                  <button style={styles.cancelBtn} onClick={() => handleCancel(a.id)}>
                    Cancel
                  </button>
                </td>
                <td>
                  <button style={styles.completeBtn}>Completed</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

// ---- Styles ----
const styles = {
  container: {
    background: "linear-gradient(135deg, #f0f4ff, #e8f0fe)",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    maxWidth: "900px",
    margin: "40px auto",
    fontFamily: "'Poppins', sans-serif",
  },
  heading: {
    textAlign: "center",
    color: "#2c3e50",
    fontSize: "28px",
    marginBottom: "25px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  headerRow: {
    backgroundColor: "#4a90e2",
    color: "white",
    textAlign: "left",
    fontSize: "16px",
  },
  row: {
    textAlign: "left",
    borderBottom: "1px solid #ddd",
    transition: "background 0.3s",
  },
  cancelBtn: {
    background: "#e74c3c",
    color: "white",
    padding: "8px 14px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background 0.3s",
  },
  completeBtn: {
    background: "#27ae60",
    color: "white",
    padding: "8px 14px",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background 0.3s",
  },
};


