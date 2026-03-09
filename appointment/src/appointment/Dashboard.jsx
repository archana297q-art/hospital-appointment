import React from "react";
import Layout from "./Layout";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <Layout>
       

      {/* Top Banner Image */}
      <div
        style={{
          width: "100%",
          height: "350px",
          backgroundImage: "url('/hospital.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "10px",
          // marginTop:"20px"
        }}
        className="shadow mb-4"
      ></div>

     

      <div className="p-4 bg-light rounded shadow mt-3">
        <h4>Welcome!</h4>
        <h3 className="fw-bold">Test Doctor.</h3>
        <p className="text-muted">
          Thanks for joining with us. You can view your daily schedule and reach patients anytime.
        </p>
       

<Link to="/appointment">
  <button className="btn btn-primary">View My Appointments</button>
</Link>

      </div>

      {/* Status Cards */}
      <h4 className="mt-4 fw-bold">Status</h4>

      <div className="row g-3">
        <div className="col-md-3">
          <div className="card p-3 shadow-sm">
            <h5>1</h5>
            <p className="text-muted">All Doctors</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 shadow-sm">
            <h5>2</h5>
            <p className="text-muted">All Patients</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 shadow-sm">
            <h5>1</h5>
            <p className="text-muted">New Booking</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 shadow-sm">
            <h5>0</h5>
            <p className="text-muted">Today Sessions</p>
          </div>
        </div>
      </div>

      {/* Upcoming Sessions */}
      <h4 className="mt-4 fw-bold">Your Upcoming Sessions</h4>

      <div className="card shadow-sm p-3">
        <table className="table">
          <thead>
            <tr>
              <th>Session Title</th>
              <th>Scheduled Date</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={3} className="text-center text-muted">
                No upcoming session
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default Dashboard;
