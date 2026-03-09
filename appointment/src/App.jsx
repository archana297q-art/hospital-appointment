import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import './App.css'
import Login from "./appointment/Login";
import Home from "./appointment/Home";
import Doctor from "./appointment/Doctor";
import Bookappointment from "./appointment/Bookappointment";
import MyAppointment from "./appointment/Myappointment";
import Dashboard from "./appointment/Dashboard";
import Prescription from "./appointment/Prescription";


function App() {

  const [isLogged, setIsLogged] = useState(false);

  return (
    <BrowserRouter>

      {isLogged && (
        <nav style={{ padding: "10px", display: "flex", gap: "20px", justifyContent: "center" }}>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/hospital">Home</Link>
          <Link to="/doctor">Doctor</Link>
          <Link to="/book">Book</Link>
          <Link to="/appointment">Appointments</Link>
          <Link to="/prescription">Prescription</Link>
          <Link to="/search">Search</Link>
        </nav>
      )}

      <Routes>

  <Route path="/" element={<Login setIsLogged={setIsLogged} />} />
  <Route path="/login" element={<Login setIsLogged={setIsLogged} />} />

  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/hospital" element={<Home />} />
  <Route path="/doctor" element={<Doctor />} />
  <Route path="/book" element={<Bookappointment />} />
  <Route path="/appointment" element={<MyAppointment />} />
  <Route path="/prescription" element={<Prescription />} />
  

</Routes>

    </BrowserRouter>
  );
}

export default App;