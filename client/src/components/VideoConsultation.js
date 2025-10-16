import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function VideoConsultation() {
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);

  useEffect(() => {
    fetchUpcomingAppointments();
  }, []);

  const fetchUpcomingAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/appointments/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Filter upcoming appointments (future dates)
      const upcoming = res.data.filter(apt =>
        new Date(apt.datetime) > new Date() && apt.status === 'confirmed'
      );
      setUpcomingAppointments(upcoming);
    } catch (e) {
      console.error('Error fetching appointments:', e);
    }
  };

  const joinConsultation = (appointmentId) => {
    // Find the appointment to get the stored video link
    const appointment = upcomingAppointments.find(apt => apt._id === appointmentId);
    if (appointment && appointment.videoLink) {
      window.open(appointment.videoLink, '_blank');
    } else {
      // Fallback if no link (shouldn't happen for confirmed video appointments)
      alert('Video link not available. Please check your notifications.');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Video Consultation</h2>

      <div className="alert alert-info">
        <h5>Video Consultation Information</h5>
        <p>This is a placeholder for video consultation functionality. In a production environment, this would integrate with platforms like Zoom, Google Meet, or dedicated telemedicine solutions.</p>
        <ul>
          <li>Consultations are scheduled through the appointment system</li>
          <li>Links are generated automatically when appointments are confirmed</li>
          <li>All consultations are recorded for medical records</li>
        </ul>
      </div>

      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Upcoming Video Consultations</h5>
          {upcomingAppointments.length === 0 ? (
            <p>No upcoming video consultations scheduled.</p>
          ) : (
            <div className="list-group">
              {upcomingAppointments
                .filter(apt => apt.mode === 'video')
                .map(apt => (
                  <div key={apt._id} className="list-group-item">
                    <div className="d-flex w-100 justify-content-between">
                      <h6 className="mb-1">{apt.doctor?.name || 'Doctor'}</h6>
                      <small>{new Date(apt.datetime).toLocaleString()}</small>
                    </div>
                    <p className="mb-1">Specialization: {apt.doctor?.specialization || 'General'}</p>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => joinConsultation(apt._id)}
                    >
                      Join Consultation
                    </button>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      <div className="card mt-4">
        <div className="card-body">
          <h5 className="card-title">How Video Consultations Work</h5>
          <ol>
            <li>Book an appointment with video consultation mode</li>
            <li>Complete payment for the appointment</li>
            <li>Wait for doctor confirmation</li>
            <li>Join the consultation at the scheduled time using the link above</li>
            <li>Consultation will be recorded and added to your medical history</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
