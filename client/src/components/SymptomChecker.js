import React, {useState} from 'react';
import axios from 'axios';

export default function SymptomChecker(){
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit(e){
    e.preventDefault();
    if (!symptoms.trim()) {
      alert('Please enter your symptoms');
      return;
    }
    setLoading(true);
    try{
      const res = await axios.post('http://localhost:5000/api/symptom', {symptoms});
      setResult(res.data);
    }catch(e){
      alert('Failed to get suggestion. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">AI Symptom Checker</h2>

      <div className="alert alert-info">
        <h5>How it works:</h5>
        <p>Describe your symptoms in detail, and our AI will suggest the most appropriate medical specialization for your condition. This is a mock implementation for demonstration purposes.</p>
      </div>

      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Enter Your Symptoms</h5>
          <form onSubmit={submit}>
            <div className="mb-3">
              <label htmlFor="symptoms" className="form-label">Describe your symptoms:</label>
              <textarea
                className="form-control"
                id="symptoms"
                rows={4}
                value={symptoms}
                onChange={e => setSymptoms(e.target.value)}
                placeholder='Example: I have a headache, fever, and sore throat...'
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Analyzing...' : 'Get Suggestion'}
            </button>
          </form>
        </div>
      </div>

      {result && (
        <div className="card mt-4">
          <div className="card-body">
            <h5 className="card-title text-success">AI Suggestion</h5>
            <div className="alert alert-success">
              <strong>Suggested Specialization:</strong> {result.specialization}
            </div>
            <p className="mb-0">
              <strong>Next Steps:</strong> Use the appointment booking system to find and schedule with a doctor in this specialization.
              You can search for doctors by specialization in the Appointments section.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
