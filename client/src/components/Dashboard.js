import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Dashboard(){
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    appointments: 0,
    prescriptions: 0,
    payments: 0,
    notifications: 0
  });

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      // Decode token to get user info (simple decode, in production use proper JWT library)
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUser(payload);

      // Fetch user stats
      const [aptRes, presRes, notifRes] = await Promise.all([
        axios.get('http://localhost:5000/api/appointments/me', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5000/api/prescriptions/me', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5000/api/notifications/me', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setStats({
        appointments: aptRes.data.length,
        prescriptions: presRes.data.length,
        payments: 0, // Payment history not implemented yet
        notifications: notifRes.data.filter(n => !n.read).length
      });
    } catch (e) {
      console.error('Error fetching dashboard data:', e);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h2 className="mb-4">Welcome to Online Healthcare System</h2>

          {user && (
            <div className="alert alert-success mb-4">
              <h5>Welcome back, {user.name || 'User'}!</h5>
              <p className="mb-0">Role: {user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'N/A'}</p>
            </div>
          )}

          <div className="row mb-4">
            <div className="col-md-4">
              <div className="card text-center">
                <div className="card-body">
                  <h5 className="card-title text-primary">{stats.appointments}</h5>
                  <p className="card-text">Total Appointments</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center">
                <div className="card-body">
                  <h5 className="card-title text-success">{stats.prescriptions}</h5>
                  <p className="card-text">Prescriptions</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center">
                <div className="card-body">
                  <h5 className="card-title text-info">{stats.payments}</h5>
                  <p className="card-text">Payments Made</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center">
                <div className="card-body">
                  <Link to="/notifications" className="text-decoration-none">
                    <h5 className="card-title text-warning">{stats.notifications}</h5>
                    <p className="card-text">Unread Notifications</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Quick Actions</h5>
                  <div className="d-grid gap-2">
                    {user?.role === 'doctor' ? (
                      <>
                        <a href="/doctor/appointments" className="btn btn-primary">View Scheduled Appointments</a>
                        <a href="/doctor/prescriptions" className="btn btn-secondary">Create & Manage Prescriptions</a>
                        <a href="/doctor/history" className="btn btn-info">Access Patient Medical History</a>
                        <a href="/doctor/consultations" className="btn btn-success">Conduct Video Consultations</a>
                      </>
                    ) : (
                      <>
                        <a href="/appointments" className="btn btn-primary">Book Appointment</a>
                        <a href="/symptom" className="btn btn-secondary">Check Symptoms</a>
                        <a href="/history" className="btn btn-info">View History</a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">System Features</h5>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">✓ User Authentication (JWT)</li>
                    <li className="list-group-item">✓ AI Symptom Checker</li>
                    <li className="list-group-item">✓ Appointment Booking</li>
                    <li className="list-group-item">✓ Video Consultations</li>
                    <li className="list-group-item">✓ Payment Processing</li>
                    <li className="list-group-item">✓ Prescription Management</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="alert alert-info mt-4">
            <h5>Getting Started</h5>
            <ol>
              <li>Use the AI Symptom Checker to get specialization suggestions</li>
              <li>Book appointments with doctors based on your needs</li>
              <li>Make payments for your appointments</li>
              <li>Join video consultations at scheduled times</li>
              <li>View your medical history and prescriptions</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
