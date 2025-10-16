import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import SymptomChecker from './components/SymptomChecker';
import Dashboard from './components/Dashboard';
import AppointmentBooking from './components/AppointmentBooking';
import Payment from './components/Payment';
import Prescription from './components/Prescription';
import VideoConsultation from './components/VideoConsultation';
import History from './components/History';
import Notification from './components/Notification';
import DoctorAppointments from './components/DoctorAppointments';
import DoctorPrescriptions from './components/DoctorPrescriptions';
import DoctorHistory from './components/DoctorHistory';
import DoctorConsultations from './components/DoctorConsultations';

export default function App(){
  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');
  const isLoggedIn = !!token;

  useEffect(() => {
    if (token) {
      // Decode token to get user info
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser(payload);
      } catch (e) {
        console.error('Error decoding token:', e);
      }
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/dashboard">Online Healthcare</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {isLoggedIn ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/dashboard">Dashboard</Link>
                  </li>
                  {user?.role === 'doctor' ? (
                    <>
                      <li className="nav-item">
                        <Link className="nav-link" to="/doctor/appointments">Appointments</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" to="/doctor/consultations">Video Consultations</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" to="/doctor/prescriptions">Prescriptions</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" to="/doctor/history">Patient History</Link>
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="nav-item">
                        <Link className="nav-link" to="/appointments">Appointments</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" to="/video">Video Consultation</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" to="/notifications">Notifications</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" to="/prescriptions">Prescriptions</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" to="/history">History</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" to="/symptom">AI Symptom Checker</Link>
                      </li>
                    </>
                  )}
                  <li className="nav-item">
                    <button className="btn btn-outline-danger ms-2" onClick={handleLogout}>Logout</button>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">Login</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/register">Register</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
      <div className="container mt-4">
        <Routes>
          <Route path='/' element={<Login/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/register' element={<Register/>} />
          <Route path='/dashboard' element={<Dashboard/>} />
          <Route path='/appointments' element={<AppointmentBooking/>} />
          <Route path='/video' element={<VideoConsultation/>} />
          <Route path='/notifications' element={<Notification/>} />
          <Route path='/payment' element={<Payment/>} />
          <Route path='/prescriptions' element={<Prescription/>} />
          <Route path='/history' element={<History/>} />
          <Route path='/symptom' element={<SymptomChecker/>} />
          {/* Doctor-specific routes */}
          <Route path='/doctor/appointments' element={<DoctorAppointments/>} />
          <Route path='/doctor/prescriptions' element={<DoctorPrescriptions/>} />
          <Route path='/doctor/history' element={<DoctorHistory/>} />
          <Route path='/doctor/consultations' element={<DoctorConsultations/>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
