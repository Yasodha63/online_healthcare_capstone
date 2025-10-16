import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      const res = await axios.post('http://localhost:5000/api/auth/register', {name, email, password, role});
      alert('Registration successful! Please login with your credentials.');
      navigate('/login');
    }catch(e){
      alert('Registration failed: ' + (e.response?.data?.message || 'Unknown error'));
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h3 className="card-title text-center">Create Your Account</h3>
              <form onSubmit={submit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Full Name:</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    placeholder='Enter your full name'
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email:</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder='Enter your email'
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password:</label>
                  <input
                    type='password'
                    className="form-control"
                    id="password"
                    placeholder='Enter your password'
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="role" className="form-label">Role:</label>
                  <select
                    className="form-select"
                    id="role"
                    value={role}
                    onChange={e => setRole(e.target.value)}
                  >
                    <option value='patient'>Patient</option>
                    <option value='doctor'>Doctor</option>
                    <option value='admin'>Admin</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-success w-100">Register</button>
              </form>
              <p className="text-center mt-3">
                Already have an account? <a href="/login">Login here</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
