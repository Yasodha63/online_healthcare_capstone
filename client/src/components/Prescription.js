import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Prescription() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState('');
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', notes: '' }]);
  const [notes, setNotes] = useState('');
  const [isDoctor, setIsDoctor] = useState(false);

  useEffect(() => {
    checkUserRole();
    fetchPrescriptions();
    if (isDoctor) {
      fetchDoctorAppointments();
    }
  }, [isDoctor]);

  const checkUserRole = () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setIsDoctor(payload.role === 'doctor');
      } catch (e) {
        console.error('Error decoding token:', e);
      }
    }
  };

  const fetchPrescriptions = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/prescriptions/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPrescriptions(res.data);
    } catch (e) {
      console.error('Error fetching prescriptions:', e);
    }
  };

  const fetchDoctorAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/appointments/doctor', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(res.data);
    } catch (e) {
      console.error('Error fetching appointments:', e);
    }
  };

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '', notes: '' }]);
  };

  const updateMedicine = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  const removeMedicine = (index) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const submitPrescription = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const apt = appointments.find(a => a._id === selectedAppointment);
      if (!apt) return alert('Appointment not found');

      const res = await axios.post('http://localhost:5000/api/prescriptions', {
        appointment: selectedAppointment,
        patient: apt.patient._id,
        medicines: medicines.filter(m => m.name.trim()),
        notes
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Prescription created successfully!');
      setSelectedAppointment('');
      setMedicines([{ name: '', dosage: '', notes: '' }]);
      setNotes('');
    } catch (e) {
      alert('Failed to create prescription: ' + (e.response?.data?.msg || 'Unknown error'));
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">{isDoctor ? 'Manage Prescriptions' : 'My Prescriptions'}</h2>

      {isDoctor && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Create New Prescription</h5>
            <form onSubmit={submitPrescription}>
              <div className="mb-3">
                <label htmlFor="appointment" className="form-label">Select Appointment</label>
                <select
                  className="form-select"
                  id="appointment"
                  value={selectedAppointment}
                  onChange={(e) => setSelectedAppointment(e.target.value)}
                  required
                >
                  <option value="">Choose an appointment...</option>
                  {appointments.map(apt => (
                    <option key={apt._id} value={apt._id}>
                      {apt.patient?.name || 'Patient'} - {new Date(apt.datetime).toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Medicines</label>
                {medicines.map((med, index) => (
                  <div key={index} className="row mb-2">
                    <div className="col-md-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Medicine name"
                        value={med.name}
                        onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Dosage"
                        value={med.dosage}
                        onChange={(e) => updateMedicine(index, 'dosage', e.target.value)}
                      />
                    </div>
                    <div className="col-md-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Notes"
                        value={med.notes}
                        onChange={(e) => updateMedicine(index, 'notes', e.target.value)}
                      />
                    </div>
                    <div className="col-md-1">
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => removeMedicine(index)}
                        disabled={medicines.length === 1}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
                <button type="button" className="btn btn-outline-primary btn-sm" onClick={addMedicine}>
                  Add Medicine
                </button>
              </div>

              <div className="mb-3">
                <label htmlFor="notes" className="form-label">Additional Notes</label>
                <textarea
                  className="form-control"
                  id="notes"
                  rows="3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">Create Prescription</button>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-body">
          <h5 className="card-title">{isDoctor ? 'All Prescriptions' : 'My Prescriptions'}</h5>
          {prescriptions.length === 0 ? (
            <p>No prescriptions found.</p>
          ) : (
            <div className="accordion" id="prescriptionAccordion">
              {prescriptions.map((pres, index) => (
                <div key={pres._id} className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#collapse${index}`}
                    >
                      Prescription from {pres.doctor?.name || 'Doctor'} - {new Date(pres.createdAt).toLocaleDateString()}
                    </button>
                  </h2>
                  <div id={`collapse${index}`} className="accordion-collapse collapse" data-bs-parent="#prescriptionAccordion">
                    <div className="accordion-body">
                      <h6>Medicines:</h6>
                      <ul>
                        {pres.medicines.map((med, i) => (
                          <li key={i}>
                            <strong>{med.name}</strong> - {med.dosage}
                            {med.notes && <span> ({med.notes})</span>}
                          </li>
                        ))}
                      </ul>
                      {pres.notes && (
                        <div>
                          <h6>Notes:</h6>
                          <p>{pres.notes}</p>
                        </div>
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
  );
}
