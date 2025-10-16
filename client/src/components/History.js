import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function History() {
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem('token');
      const [aptRes, presRes, payRes] = await Promise.all([
        axios.get('http://localhost:5000/api/appointments/me', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5000/api/prescriptions/me', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('http://localhost:5000/api/payments/me', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      setAppointments(aptRes.data);
      setPrescriptions(presRes.data);
      setPayments(payRes.data);
    } catch (e) {
      console.error('Error fetching history:', e);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      booked: 'badge bg-warning',
      confirmed: 'badge bg-info',
      completed: 'badge bg-success',
      cancelled: 'badge bg-danger'
    };
    return badges[status] || 'badge bg-secondary';
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Medical History</h2>

      <div className="row">
        <div className="col-md-12">
          <div className="card mb-4">
            <div className="card-body">
              <h5 className="card-title">Appointment History</h5>
              {appointments.length === 0 ? (
                <p>No appointment history found.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Doctor</th>
                        <th>Date & Time</th>
                        <th>Mode</th>
                        <th>Status</th>
                        <th>Fee</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.map(apt => (
                        <tr key={apt._id}>
                          <td>{apt.doctor?.name || 'Doctor'}</td>
                          <td>{new Date(apt.datetime).toLocaleString()}</td>
                          <td>{apt.mode}</td>
                          <td>
                            <span className={getStatusBadge(apt.status)}>{apt.status}</span>
                          </td>
                          <td>${apt.fee}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-body">
              <h5 className="card-title">Prescription History</h5>
              {prescriptions.length === 0 ? (
                <p>No prescription history found.</p>
              ) : (
                <div className="accordion" id="prescriptionHistoryAccordion">
                  {prescriptions.map((pres, index) => (
                    <div key={pres._id} className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#historyCollapse${index}`}
                        >
                          {pres.doctor?.name || 'Doctor'} - {new Date(pres.createdAt).toLocaleDateString()}
                        </button>
                      </h2>
                      <div id={`historyCollapse${index}`} className="accordion-collapse collapse" data-bs-parent="#prescriptionHistoryAccordion">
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
                              <h6>Doctor's Notes:</h6>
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

          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Payment History</h5>
              {payments.length === 0 ? (
                <p>No payment history found.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Doctor</th>
                        <th>Appointment Date</th>
                        <th>Amount</th>
                        <th>Payment Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map(payment => (
                        <tr key={payment._id}>
                          <td>{payment.appointment?.doctor?.name || 'Doctor'}</td>
                          <td>{new Date(payment.appointment?.datetime).toLocaleString()}</td>
                          <td>${payment.amount}</td>
                          <td>{new Date(payment.paidAt).toLocaleString()}</td>
                          <td>
                            <span className={`badge ${payment.status === 'paid' ? 'bg-success' : 'bg-warning'}`}>
                              {payment.status}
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
        </div>
      </div>
    </div>
  );
}
