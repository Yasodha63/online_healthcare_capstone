import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function DoctorPrescriptions() {
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState('');
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', duration: '' }]);
  const [notes, setNotes] = useState('');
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
      // Filter for confirmed or completed appointments
      const eligibleAppointments = res.data.filter(apt =>
        apt.status === 'confirmed' || apt.status === 'completed'
      );
      setAppointments(eligibleAppointments);
    } catch (e) {
      console.error('Error fetching appointments:', e);
    } finally {
      setLoading(false);
    }
  };

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '', duration: '' }]);
  };

  const updateMedicine = (index, field, value) => {
    const updatedMedicines = [...medicines];
    updatedMedicines[index][field] = value;
    setMedicines(updatedMedicines);
  };

  const removeMedicine = (index) => {
    if (medicines.length > 1) {
      setMedicines(medicines.filter((_, i) => i !== index));
    }
  };

  const createPrescription = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const appointment = appointments.find(apt => apt._id === selectedAppointment);
      if (!appointment) return alert('Please select a valid appointment');

      const prescriptionData = {
        appointment: selectedAppointment,
        patient: appointment.patient._id,
        medicines: medicines.filter(med => med.name.trim() !== ''),
        notes
      };

      await axios.post('http://localhost:5000/api/prescriptions', prescriptionData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Prescription created successfully!');
      setSelectedAppointment('');
      setMedicines([{ name: '', dosage: '', duration: '' }]);
      setNotes('');
    } catch (e) {
      alert('Failed to create prescription: ' + (e.response?.data?.msg || 'Unknown error'));
    }
  };

  if (loading) {
    return <div className="container mt-4"><div className="text-center">Loading appointments...</div></div>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Create & Manage Prescriptions</h2>

      <div className="row">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Create New Prescription</h5>
              <form onSubmit={createPrescription}>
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
                        {apt.patient?.name || 'Patient'} - {new Date(apt.datetime).toLocaleDateString()}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Medicines</label>
                  {medicines.map((medicine, index) => (
                    <div key={index} className="row mb-2">
                      <div className="col-md-4">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Medicine name"
                          value={medicine.name}
                          onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-3">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Dosage (e.g., 1 tablet)"
                          value={medicine.dosage}
                          onChange={(e) => updateMedicine(index, 'dosage', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-3">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Duration (e.g., 7 days)"
                          value={medicine.duration}
                          onChange={(e) => updateMedicine(index, 'duration', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-2">
                        {medicines.length > 1 && (
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => removeMedicine(index)}
                          >
                            Remove
                          </button>
                        )}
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
                    placeholder="Any additional instructions or notes..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">Create Prescription</button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Instructions</h5>
              <ul className="list-unstyled">
                <li>✅ Select a confirmed appointment</li>
                <li>✅ Add medicine details (name, dosage, duration)</li>
                <li>✅ Include additional notes if needed</li>
                <li>✅ Patient will receive the prescription</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
