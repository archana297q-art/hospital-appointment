import { useEffect, useState } from "react";
import Layout from "./Layout";

export default function Doctor() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setDoctors(data));
  }, []);

  return (
    <Layout>
      <div className="container">
        <h2 className="mb-4">Top Doctors</h2>

        <div className="doctor-list d-flex flex-wrap gap-4">
          {doctors.map(doc => (
            <div
              className="doc-card shadow p-3 rounded"
              style={{ width: "250px" }}
              key={doc.id}
            >
              <img
                src={`https://i.pravatar.cc/150?img=${doc.id}`}
                alt="doctor"
                className="doc-avatar rounded-circle mb-3"
                width="80"
              />

              <h5>{doc.name}</h5>
              <p className="text-muted small">General Physician</p>
              <div className="rating">⭐ 4.{doc.id}</div>
            </div>
          ))}
        </div>

      </div>
    </Layout>
  );
}
