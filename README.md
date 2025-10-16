# Online Healthcare System - MERN Stack Capstone Project

A comprehensive healthcare management platform built with the MERN stack, featuring patient-doctor appointment booking, AI-powered symptom checking, payment processing, prescription management, and video consultations.

## 🚀 Features

- **User Authentication**: Secure JWT-based authentication for patients and doctors
- **AI Symptom Checker**: Intelligent medical specialization suggestions based on symptoms
- **Appointment Booking**: Easy scheduling with available doctors
- **Video Consultations**: Integrated video calling for remote consultations
- **Payment Processing**: Secure payment handling for appointments
- **Prescription Management**: Digital prescription creation and management
- **Medical History**: Comprehensive patient records and history tracking
- **Responsive Design**: Bootstrap-powered UI that works on all devices

## 🛠 Tech Stack

### Frontend
- React 18 with Hooks
- React Router for navigation
- Bootstrap 5 for responsive UI
- Axios for API communication
- JWT for client-side authentication

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT for secure authentication
- bcrypt for password hashing
- CORS for cross-origin requests

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or cloud instance like MongoDB Atlas)
- npm or yarn package manager

## 🚀 Getting Started

### 1. Clone and Setup

```bash
# Clone the repository
git clone <repository-url>
cd online_healthcare_capstone
```

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your configuration
# MONGO_URI=mongodb://localhost:27017/healthcare
# JWT_SECRET=your_secure_jwt_secret_key_here
# PORT=5000

# Start MongoDB service (if using local MongoDB)

# Start the server
npm start
```

### 3. Frontend Setup

```bash
# Open new terminal and navigate to client directory
cd client

# Install dependencies
npm install

# Start the development server
npm start
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📖 Usage Guide

### For Patients:
1. **Register**: Create a new account with your details
2. **Login**: Authenticate with your credentials
3. **Dashboard**: View your appointments, prescriptions, and quick actions
4. **Symptom Checker**: Describe symptoms to get doctor specialization suggestions
5. **Book Appointments**: Schedule consultations with recommended doctors
6. **Make Payments**: Pay for booked appointments securely
7. **Video Consultations**: Join scheduled video calls with doctors
8. **Medical History**: View past appointments and prescriptions

### For Doctors:
- View scheduled appointments
- Create and manage prescriptions
- Access patient medical history
- Conduct video consultations

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Appointments
- `GET /api/appointments/me` - Get user's appointments
- `POST /api/appointments` - Book new appointment

### Payments
- `POST /api/payments/pay` - Process appointment payment

### Prescriptions
- `GET /api/prescriptions/me` - Get user's prescriptions
- `POST /api/prescriptions` - Create prescription (doctor only)

### Symptom Checker
- `POST /api/symptom` - Get specialization suggestion

### Doctors
- `GET /api/doctors` - List all doctors

## 📁 Project Structure

```
online_healthcare_capstone/
├── client/                          # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/             # React components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── AppointmentBooking.js
│   │   │   ├── Payment.js
│   │   │   ├── Prescription.js
│   │   │   ├── VideoConsultation.js
│   │   │   ├── History.js
│   │   │   └── SymptomChecker.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
├── server/                         # Node.js backend
│   ├── models/                     # MongoDB models
│   │   ├── User.js
│   │   ├── Appointment.js
│   │   ├── Payment.js
│   │   └── Prescription.js
│   ├── routes/                     # API routes
│   │   ├── auth.js
│   │   ├── appointment.js
│   │   ├── payment.js
│   │   ├── prescription.js
│   │   ├── doctor.js
│   │   └── symptom.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── symptomSuggest.js
│   ├── index.js
│   ├── package.json
│   └── README.md
├── README.md                       # Main project README
└── TODO.md                         # Project progress tracker
```

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Protected API routes
- CORS configuration
- Input validation and sanitization

## 🧪 Testing

The application has been tested for:
- User registration and login flows
- Appointment booking and retrieval
- Payment processing
- Symptom checker functionality
- API endpoint responses
- Frontend-backend integration

## 🚀 Deployment

### Production Considerations:
- Use environment variables for sensitive data
- Set up proper MongoDB production instance
- Configure HTTPS/SSL certificates
- Implement rate limiting and security middleware
- Add comprehensive error logging
- Set up monitoring and analytics

### Deployment Steps:
1. Build the React app: `npm run build` in client directory
2. Set production environment variables
3. Deploy backend to hosting service (Heroku, DigitalOcean, etc.)
4. Serve React build files from backend or CDN
5. Configure domain and SSL certificates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is developed as part of a capstone project for educational purposes.

## 📞 Support

For questions or issues, please check the individual README files in client/ and server/ directories for detailed documentation.
