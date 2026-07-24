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
import Forbidden from './pages/Forbidden'; // Zdiha
import PatientProfile from './pages/patientProfile/PatientProfile';
import MedecinProfile from './pages/medecinProfile/MedecinProfile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/403" element={<Forbidden />} />

        <Route path="/*" element={
          <PrivateRoute>
            <MainLayout>
              <Routes>
                <Route path="/" element={
                  <PrivateRoute allowedRoles={"ADMIN"}>
                    <Dashboard/>
                  </PrivateRoute>
                } />
                <Route path="/about" element={<About />} />
                <Route path="/patients" element={
                  <PrivateRoute allowedRoles={["ADMIN"]}>
                    <Patients />
                  </PrivateRoute>
                } />
                <Route path="/doctors" element={
                  <PrivateRoute allowedRoles={["ADMIN"]}>
                    <Doctors />
                  </PrivateRoute>
                } />

                <Route path="/appointments" element={
                  <PrivateRoute allowedRoles={"ADMIN"}>
                    <Appointments/>
                  </PrivateRoute>
                } />
              
                <Route path="/patients/profile" element={
                  <PrivateRoute allowedRoles={["PATIENT","ADMIN"]}>
                  <PatientProfile/>
                  </PrivateRoute> 
                }/>

                <Route path="/medecins/profile" element={
                  <PrivateRoute allowedRoles={["MEDECIN", "ADMIN"]}>
                    <MedecinProfile />
                  </PrivateRoute>
                } /> 
              </Routes>
            </MainLayout>
          </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;