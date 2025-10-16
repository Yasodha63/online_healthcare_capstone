import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function AppointmentBooking() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [datetime, setDatetime] = useState('');
  const [mode, setMode] = useState('in-person');
  const [fee, setFee] = useState(100);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchDoctors();
    fetchMyAppointments();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/doctors');
      setDoctors(res.data);
    } catch (e) {
      console.error('Error fetching doctors:', e);
    }
  };

  const fetchMyAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/appointments/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(res.data);
    } catch (e) {
      console.error('Error fetching appointments:', e);
    }
  };

  const bookAppointment = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/appointments', {
        doctor: selectedDoctor,
        datetime,
        mode,
        fee
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Appointment booked successfully!');
      setSelectedDoctor('');
      setDatetime('');
      setMode('in-person');
      setFee(100);
      fetchMyAppointments(); // Refresh appointments
    } catch (e) {
      alert('Failed to book appointment: ' + (e.response?.data?.msg || 'Unknown error'));
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Book an Appointment</h2>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Book New Appointment</h5>
              <form onSubmit={bookAppointment}>
                <div className="mb-3">
                  <label htmlFor="doctor" className="form-label">Select Doctor</label>
                  <select
                    className="form-select"
                    id="doctor"
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    required
                  >
                    <option value="">Choose a doctor...</option>
                    {doctors.map(doctor => (
                      <option key={doctor._id} value={doctor._id}>
                        {doctor.name} - {doctor.specialization || 'General'}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="datetime" className="form-label">Date & Time</label>
                  <input
                    type="datetime-local"
                    className="form-control"
                    id="datetime"
                    value={datetime}
                    onChange={(e) => setDatetime(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="mode" className="form-label">Consultation Mode</label>
                  <select
                    className="form-select"
                    id="mode"
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}
                  >
                    <option value="in-person">In-Person</option>
                    <option value="video">Video Call</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="fee" className="form-label">Consultation Fee ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    id="fee"
                    value={fee}
                    onChange={(e) => setFee(e.target.value)}
                    min="0"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">Book Appointment</button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">My Appointments</h5>
              {appointments.length === 0 ? (
                <p>No appointments booked yet.</p>
              ) : (
                <ul className="list-group">
                  {appointments.map(apt => (
                    <li key={apt._id} className="list-group-item">
                      <strong>{apt.doctor?.name || 'Doctor'}</strong><br/>
                      <small>{new Date(apt.datetime).toLocaleString()}</small><br/>
                      <small>Mode: {apt.mode} | Status: {apt.status} | Fee: ${apt.fee}</small>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
