import React from "react";
import { Link } from "react-router-dom";

function Layout({ children }) {
  return (
    <>
      {/* Inline CSS for hover effect */}
      <style>{`
        .sidebar-link {
          color: black !important;
          cursor: pointer;
          padding: 8px 12px;
          border-radius: 4px;
          transition: 0.25s;
          text-decoration: none;
          display: block;
        }

        .sidebar-link:hover {
          background-color: #ffffff80; 
          font-weight: bold;
          transform: translateX(5px);
        }
      `}</style>

      {/* ================= TOP NAV BAR ================= */}
      <div
        style={{
          width: "100%",
          height: "80px",
          backgroundColor: "#0af2faff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 1000,
        }}
      >
        <h3 className="fw-bold mt-2">Hospital management system</h3>
      </div>

      <div className="d-flex" style={{ minHeight: "100vh" }}>
        
        {/* ================= SIDEBAR ================= */}
        <div
          className="shadow p-2"
          style={{
            backgroundColor: "aqua",
            width: "250px",
            minHeight: "100vh",
            position: "fixed",
            left: 0,
            top: "80px",
            color: "black",
          }}
        >
          <div className="text-center mb-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="profile"
              className="rounded-circle mb-2"
              width="70"
            />
            <h6 className="fw-bold">Test Doctor</h6>
            <p className="small">doctor@edoc.com</p>
          </div>

          {/* ================= MENU LINKS ================= */}
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <Link className="sidebar-link" to="/">Dashboard</Link>
            </li>

            <li className="nav-item mb-2">
              <Link className="sidebar-link" to="/prescription">My prescription</Link>
            </li>

            <li className="nav-item mb-2">
              <Link className="sidebar-link" to="/doctor">Doctor</Link>
            </li>

            <li className="nav-item mb-2">
              <Link className="sidebar-link" to="/book">bookappointment</Link>
            </li>

            <li className="nav-item mb-2">
              <Link className="sidebar-link" to="/appointment">My appointment</Link>
            </li>
             {/* <li className="nav-item mb-2">
              <Link className="sidebar-link" to="/search">My search</Link>
            </li> */}
          </ul>

          <button className="btn btn-light w-100 mt-3"><li className="nav-item mb-2">
              <Link className="sidebar-link" to="/login">log in</Link>
            </li></button>
           
        </div>

        {/* ================= PAGE CONTENT ================= */}
        <div
          className="flex-grow-1 p-4"
          style={{
            marginLeft: "260px",
            marginTop: "100px",
          }}
        >
          <div className="d-flex justify-content-end mb-3">
            <div className="text-end">
              <p className="mb-0 fw-bold">Today's Date</p>
              <span className="text-muted">
                {new Date().toISOString().split("T")[0]}
              </span>
            </div>
          </div>

          {children}
        </div>
      </div>
    </>
  );
}

export default Layout;
