import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function DoctorHistory() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [patientHistory, setPatientHistory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/appointments/doctor', {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Get unique patients from appointments
      const uniquePatients = [];
      const patientIds = new Set();

      res.data.forEach(apt => {
        if (apt.patient && !patientIds.has(apt.patient._id)) {
          patientIds.add(apt.patient._id);
          uniquePatients.push(apt.patient);
        }
      });

      setPatients(uniquePatients);
    } catch (e) {
      console.error('Error fetching patients:', e);
    } finally {
      setLoading(false);
    }
  };

  const fetchPatientHistory = async (patientId) => {
    try {
      const token = localStorage.getItem('token');

      // Fetch patient's appointments and prescriptions
      const [aptRes, presRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/appointments/patient/${patientId}`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`http://localhost:5000/api/prescriptions/patient/${patientId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setPatientHistory({
        appointments: aptRes.data,
        prescriptions: presRes.data
      });
    } catch (e) {
      console.error('Error fetching patient history:', e);
      setPatientHistory(null);
    }
  };

  const handlePatientSelect = (patientId) => {
    setSelectedPatient(patientId);
    if (patientId) {
      fetchPatientHistory(patientId);
    } else {
      setPatientHistory(null);
    }
  };

  if (loading) {
    return <div className="container mt-4"><div className="text-center">Loading patients...</div></div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Patient Medical History</h2>

      <div className="row">
        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Select Patient</h5>
              <select
                className="form-select"
                value={selectedPatient}
                onChange={(e) => handlePatientSelect(e.target.value)}
              >
                <option value="">Choose a patient...</option>
                {patients.map(patient => (
                  <option key={patient._id} value={patient._id}>
                    {patient.name} ({patient.email})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="col-md-8">
          {selectedPatient && patientHistory ? (
            <div>
              <div className="card mb-4">
                <div className="card-body">
                  <h5 className="card-title">Appointment History</h5>
                  {patientHistory.appointments.length === 0 ? (
                    <p>No appointments found.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Doctor</th>
                            <th>Mode</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {patientHistory.appointments.map(apt => (
                            <tr key={apt._id}>
                              <td>{new Date(apt.datetime).toLocaleDateString()}</td>
                              <td>{apt.doctor?.name || 'N/A'}</td>
                              <td>{apt.mode}</td>
                              <td>
                                <span className={`badge ${
                                  apt.status === 'completed' ? 'bg-success' :
                                  apt.status === 'confirmed' ? 'bg-primary' :
                                  apt.status === 'cancelled' ? 'bg-danger' : 'bg-warning'
                                }`}>
                                  {apt.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Prescription History</h5>
                  {patientHistory.prescriptions.length === 0 ? (
                    <p>No prescriptions found.</p>
                  ) : (
                    <div className="row">
                      {patientHistory.prescriptions.map(pres => (
                        <div key={pres._id} className="col-md-6 mb-3">
                          <div className="card border-info">
                            <div className="card-body">
                              <h6 className="card-title">Prescription by {pres.doctor?.name}</h6>
                              <p className="card-text">
                                <small className="text-muted">
                                  {new Date(pres.createdAt).toLocaleDateString()}
                                </small>
                              </p>
                              <strong>Medicines:</strong>
                              <ul>
                                {pres.medicines.map((med, index) => (
                                  <li key={index}>
                                    {med.name} - {med.dosage} for {med.duration}
                                  </li>
                                ))}
                              </ul>
                              {pres.notes && (
                                <p><strong>Notes:</strong> {pres.notes}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : selectedPatient ? (
            <div className="text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p>Loading patient history...</p>
            </div>
          ) : (
            <div className="alert alert-info">
              <h5>Select a patient to view their medical history</h5>
              <p>Choose a patient from the dropdown to see their appointment and prescription history.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
