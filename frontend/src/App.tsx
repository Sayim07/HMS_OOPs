import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Dashboard } from '@/pages/Dashboard';
import { Patients } from '@/pages/Patients';
import { PatientForm } from '@/pages/PatientForm';
import { PatientDetail } from '@/pages/PatientDetail';
import { Doctors } from '@/pages/Doctors';
import { DoctorForm } from '@/pages/DoctorForm';
import { DoctorDetail } from '@/pages/DoctorDetail';
import { Appointments } from '@/pages/Appointments';
import { AppointmentDetail } from '@/pages/AppointmentDetail';
import { Billing } from '@/pages/Billing';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/patients/new" element={<PatientForm />} />
        <Route path="/patients/:id" element={<PatientDetail />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/new" element={<DoctorForm />} />
        <Route path="/doctors/:id" element={<DoctorDetail />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/appointments/:id" element={<AppointmentDetail />} />
        <Route path="/billing" element={<Billing />} />
      </Route>
    </Routes>
  );
}

export default App;
