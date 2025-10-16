# Online Healthcare Client

A modern React-based frontend for the Online Healthcare System, built with Bootstrap for responsive design.

## Features

- **User Authentication**: Secure login and registration with JWT tokens
- **Dashboard**: Personalized dashboard with user stats and quick actions
- **Appointment Booking**: Search doctors and book appointments
- **AI Symptom Checker**: Get medical specialization suggestions based on symptoms
- **Video Consultations**: Join scheduled video consultations
- **Payment Processing**: Secure payment processing for appointments
- **Prescription Management**: View and manage prescriptions
- **Medical History**: Comprehensive view of appointments and prescriptions

## Tech Stack

- React 18
- React Router for navigation
- Bootstrap 5 for UI components
- Axios for API calls
- JWT for authentication

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
client/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Dashboard.js
│   │   ├── AppointmentBooking.js
│   │   ├── Payment.js
│   │   ├── Prescription.js
│   │   ├── VideoConsultation.js
│   │   ├── History.js
│   │   └── SymptomChecker.js
│   ├── App.js
│   ├── index.js
│   └── api.js
├── package.json
└── README.md
```

## Usage

1. **Registration**: New users must register first, then login
2. **Login**: Authenticate with email and password
3. **Dashboard**: View personal stats and access all features
4. **Appointments**: Book appointments with available doctors
5. **Payments**: Pay for booked appointments
6. **Consultations**: Join video calls at scheduled times
7. **History**: View past appointments and prescriptions

## API Integration

The client communicates with the backend server running on `http://localhost:5000`. All API calls include proper authentication headers when required.

## Contributing

1. Follow the existing code style and structure
2. Use Bootstrap classes for consistent styling
3. Ensure responsive design for all screen sizes
4. Test all new features thoroughly

## License

This project is part of the Online Healthcare Capstone project.
