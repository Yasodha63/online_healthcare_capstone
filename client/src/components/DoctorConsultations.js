import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function DoctorConsultations() {
  const [upcomingConsultations, setUpcomingConsultations] = useState([]);
  const [activeConsultation, setActiveConsultation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConsultations();
  }, []);

  const fetchConsultations = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/appointments/doctor', {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Filter for video consultations that are confirmed and upcoming
      const now = new Date();
      const upcoming = res.data.filter(apt =>
        apt.mode === 'video' &&
        (apt.status === 'confirmed' || apt.status === 'booked') &&
        new Date(apt.datetime) > now
      );

      setUpcomingConsultations(upcoming);
    } catch (e) {
      console.error('Error fetching consultations:', e);
    } finally {
      setLoading(false);
    }
  };

  const startConsultation = (appointment) => {
    setActiveConsultation(appointment);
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

  const endConsultation = async () => {
    if (activeConsultation) {
      try {
        const token = localStorage.getItem('token');
        await axios.put(`http://localhost:5000/api/appointments/${activeConsultation._id}`, { status: 'completed' }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert('Consultation completed successfully!');
        setActiveConsultation(null);
        fetchConsultations(); // Refresh the list
      } catch (e) {
        alert('Failed to complete consultation: ' + (e.response?.data?.msg || 'Unknown error'));
      }
    }
  };

  if (loading) {
    return <div className="container mt-4"><div className="text-center">Loading consultations...</div></div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Video Consultations</h2>

      {activeConsultation ? (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Active Consultation</h5>
                <div className="row">
                  <div className="col-md-8">
                    <div className="bg-dark text-white p-5 rounded text-center" style={{height: '400px'}}>
                      <h3>Video Call Interface</h3>
                      <p>Patient: {activeConsultation.patient?.name}</p>
                      <p>Time: {new Date(activeConsultation.datetime).toLocaleString()}</p>
                      <small className="text-muted">Video call functionality would be integrated here</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="card">
                      <div className="card-body">
                        <h6>Consultation Details</h6>
                        <p><strong>Patient:</strong> {activeConsultation.patient?.name}</p>
                        <p><strong>Email:</strong> {activeConsultation.patient?.email}</p>
                        <p><strong>Scheduled:</strong> {new Date(activeConsultation.datetime).toLocaleString()}</p>
                        <div className="d-grid gap-2">
                          <button className="btn btn-success" onClick={endConsultation}>
                            End Consultation
                          </button>
                          <button className="btn btn-secondary" onClick={() => setActiveConsultation(null)}>
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="row">
          <div className="col-md-8">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Upcoming Video Consultations</h5>
                {upcomingConsultations.length === 0 ? (
                  <div className="alert alert-info">
                    <h6>No upcoming video consultations</h6>
                    <p>You don't have any scheduled video consultations at the moment.</p>
                  </div>
                ) : (
                  <div className="list-group">
                    {upcomingConsultations.map(apt => (
                      <div key={apt._id} className="list-group-item">
                        <div className="d-flex w-100 justify-content-between">
                          <h6 className="mb-1">{apt.patient?.name || 'Patient'}</h6>
                          <small>{new Date(apt.datetime).toLocaleDateString()}</small>
                        </div>
                        <p className="mb-1">{apt.patient?.email}</p>
                        <small className="text-muted">
                          Scheduled for {new Date(apt.datetime).toLocaleTimeString()}
                        </small>
                        <br/>
                        <button
                          className="btn btn-primary btn-sm mt-2 me-2"
                          onClick={() => startConsultation(apt)}
                        >
                          Start Consultation
                        </button>
                        <button
                          className="btn btn-success btn-sm mt-2"
                          onClick={() => sendVideoLink(apt)}
                        >
                          Send Meet Code
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Quick Actions</h5>
                <div className="d-grid gap-2">
                  <button className="btn btn-outline-primary" onClick={fetchConsultations}>
                    Refresh List
                  </button>
                </div>
              </div>
            </div>

            <div className="card mt-3">
              <div className="card-body">
                <h5 className="card-title">Consultation Tips</h5>
                <ul className="list-unstyled small">
                  <li>✅ Ensure stable internet connection</li>
                  <li>✅ Test audio/video before starting</li>
                  <li>✅ Have patient medical history ready</li>
                  <li>✅ Take notes during consultation</li>
                  <li>✅ End consultation properly to update status</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
