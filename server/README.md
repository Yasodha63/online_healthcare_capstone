# Online Healthcare Server

A robust Node.js/Express backend for the Online Healthcare System with comprehensive API endpoints.

## Features

- **User Authentication**: JWT-based authentication with role management
- **Appointment Management**: Complete booking and management system
- **Payment Processing**: Mock payment integration
- **Prescription Management**: Doctor prescription creation and patient access
- **AI Symptom Checker**: Medical specialization suggestions
- **Video Consultation Support**: Integration ready for video platforms
- **Medical History**: Comprehensive patient records

## Tech Stack

- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT for secure authentication
- bcrypt for password hashing
- CORS for cross-origin requests

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or cloud instance)
- npm or yarn

### Installation

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the server directory
   - Add the following variables:
     ```
     MONGO_URI=mongodb://localhost:27017/healthcare
     JWT_SECRET=your_secure_jwt_secret_key_here
     PORT=5000
     ```

4. Start MongoDB service (if using local MongoDB)

5. Start the server:
   ```bash
   npm start
   ```

6. Verify the server is running on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Appointments
- `GET /api/appointments/me` - Get user's appointments
- `POST /api/appointments` - Book new appointment
- `GET /api/appointments/doctor` - Get doctor's appointments

### Payments
- `POST /api/payments/pay` - Process payment for appointment

### Prescriptions
- `GET /api/prescriptions/me` - Get user's prescriptions
- `POST /api/prescriptions` - Create prescription (doctor only)

### Doctors
- `GET /api/doctors` - List all doctors

### Symptom Checker
- `POST /api/symptom` - Get specialization suggestion

## Database Models

- **User**: Authentication and profile data
- **Appointment**: Booking and consultation details
- **Payment**: Transaction records
- **Prescription**: Medical prescriptions with medicines

## Project Structure

```
server/
├── models/
│   ├── User.js
│   ├── Appointment.js
│   ├── Payment.js
│   └── Prescription.js
├── routes/
│   ├── auth.js
│   ├── appointment.js
│   ├── payment.js
│   ├── prescription.js
│   ├── doctor.js
│   └── symptom.js
├── middleware/
│   └── auth.js
├── utils/
│   └── symptomSuggest.js
├── index.js
├── package.json
└── README.md
```

## Usage

1. **Start the server** with `npm start`
2. **Test endpoints** using Postman or similar tools
3. **Frontend integration** - React client connects to these APIs
4. **Database management** - MongoDB stores all application data

## Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- CORS configuration for frontend integration

## Development Notes

- All API responses follow consistent JSON format
- Error handling implemented across all endpoints
- Role-based access control (patient/doctor/admin)
- Mock payment system for demonstration

## License

This project is part of the Online Healthcare Capstone project.
