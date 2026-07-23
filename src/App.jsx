import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/dashboard/Dashboard';
import Patients from './pages/patient/Patients';
import Doctors from './pages/doctors/Doctors';
import Appointments from './pages/appointments/Appointments';
import About from './pages/about/About';
import Login from './pages/login/login';
import PrivateRoute from './components/PrivateRoute';
import PatientProfile from './pages/patientProfile/PatientProfile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/*" element={

        <PrivateRoute>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/about" element={<About />} />
          <Route path="/patients/profile" element={<PatientProfile />} /> 
        </Routes>
      </MainLayout>
      </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;