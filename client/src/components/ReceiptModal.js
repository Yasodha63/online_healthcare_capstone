import React from 'react';
import { Modal, Button } from 'react-bootstrap';

export default function ReceiptModal({ show, onHide, receipt }) {
  if (!receipt) return null;

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Payment Receipt</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="receipt-container">
          <div className="text-center mb-4">
            <h4>Online Healthcare System</h4>
            <p className="text-muted">Payment Confirmation</p>
          </div>

          <div className="receipt-details">
            <div className="row mb-2">
              <div className="col-4"><strong>Patient:</strong></div>
              <div className="col-8">{receipt.patientName}</div>
            </div>
            <div className="row mb-2">
              <div className="col-4"><strong>Doctor:</strong></div>
              <div className="col-8">{receipt.doctorName}</div>
            </div>
            <div className="row mb-2">
              <div className="col-4"><strong>Appointment:</strong></div>
              <div className="col-8">{new Date(receipt.appointmentDate).toLocaleString()}</div>
            </div>
            <div className="row mb-2">
              <div className="col-4"><strong>Amount:</strong></div>
              <div className="col-8">${receipt.amount}</div>
            </div>
            <div className="row mb-2">
              <div className="col-4"><strong>Payment Method:</strong></div>
              <div className="col-8">{receipt.paymentMethod}</div>
            </div>
            <div className="row mb-2">
              <div className="col-4"><strong>Transaction ID:</strong></div>
              <div className="col-8"><small>{receipt.transactionId}</small></div>
            </div>
          </div>

          <hr />

          <div className="text-center">
            <p className="text-success"><strong>Payment Successful!</strong></p>
            <p className="text-muted small">Thank you for using our healthcare services.</p>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
        <Button variant="primary" onClick={() => window.print()}>
          Print Receipt
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
