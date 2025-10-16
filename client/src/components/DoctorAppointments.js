import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/appointments/doctor', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(res.data);
    } catch (e) {
      console.error('Error fetching appointments:', e);
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (appointmentId, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/appointments/${appointmentId}/status`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAppointments(); // Refresh the list
      alert('Appointment status updated successfully!');
    } catch (e) {
      alert('Failed to update appointment status: ' + (e.response?.data?.msg || 'Unknown error'));
    }
  };

  const sendVideoLink = async (appointment) => {
    const meetCode = prompt('Enter Google Meet code (e.g., abc-defg-hij):');
    if (!meetCode) return;

    // Clean the meet code - remove any https://meet.google.com/ prefix if present
    let cleanCode = meetCode.trim();
    if (cleanCode.includes('meet.google.com/')) {
      cleanCode = cleanCode.split('meet.google.com/')[1];
    }
    if (cleanCode.includes('?')) {
      cleanCode = cleanCode.split('?')[0];
    }

    const videoLink = `https://meet.google.com/${cleanCode}`;

    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/notifications', {
        user: appointment.patient._id,
        message: `Your video consultation with Dr. ${appointment.doctor?.name || 'Doctor'} is ready. Join here: ${videoLink}`,
        type: 'video_call_ready',
        videoLink: videoLink
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Video link sent to patient! Opening meeting for you...');
      // Open the meeting for the doctor as well
      window.open(videoLink, '_blank');
    } catch (e) {
      alert('Failed to send video link: ' + (e.response?.data?.msg || 'Unknown error'));
    }
  };

  if (loading) {
    return <div className="container mt-4"><div className="text-center">Loading appointments...</div></div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Scheduled Appointments</h2>

      {appointments.length === 0 ? (
        <div className="alert alert-info">
          <h5>No appointments scheduled</h5>
          <p>You don't have any appointments scheduled at the moment.</p>
        </div>
      ) : (
        <div className="row">
          {appointments.map(apt => (
            <div key={apt._id} className="col-md-6 mb-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Appointment with {apt.patient?.name || 'Patient'}</h5>
                  <p className="card-text">
                    <strong>Patient Email:</strong> {apt.patient?.email || 'N/A'}<br/>
                    <strong>Date & Time:</strong> {new Date(apt.datetime).toLocaleString()}<br/>
                    <strong>Mode:</strong> {apt.mode}<br/>
                    <strong>Fee:</strong> ${apt.fee}<br/>
                    <strong>Status:</strong>
                    <span className={`badge ms-2 ${
                      apt.status === 'confirmed' ? 'bg-success' :
                      apt.status === 'cancelled' ? 'bg-danger' :
                      apt.status === 'completed' ? 'bg-primary' : 'bg-warning'
                    }`}>
                      {apt.status || 'pending'}
                    </span>
                  </p>
                  <div className="btn-group" role="group">
                    {apt.status !== 'confirmed' && apt.status !== 'completed' && (
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => updateAppointmentStatus(apt._id, 'confirmed')}
                      >
                        Confirm
                      </button>
                    )}
                    {apt.status !== 'cancelled' && apt.status !== 'completed' && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => updateAppointmentStatus(apt._id, 'cancelled')}
                      >
                        Cancel
                      </button>
                    )}
                    {apt.status === 'confirmed' && apt.mode === 'video' && (
                      <button
                        className="btn btn-info btn-sm me-1"
                        onClick={() => sendVideoLink(apt)}
                      >
                        Send Meet Code
                      </button>
                    )}
                    {apt.status === 'confirmed' && (
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => updateAppointmentStatus(apt._id, 'completed')}
                      >
                        Mark Complete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
