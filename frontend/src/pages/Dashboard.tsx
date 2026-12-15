import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  patientApi,
  doctorApi,
  appointmentApi,
  Patient,
  Doctor,
  Appointment,
} from '@/services/api';
import { StatCard } from '@/components/StatCard';
import { User, UserCircle, Calendar, Activity, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      patientApi.getAll(),
      doctorApi.getAll(),
      appointmentApi.getAll(),
    ])
      .then(([pRes, dRes, aRes]) => {
        setPatients(pRes.data);
        setDoctors(dRes.data);
        setAppointments(aRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const admittedCount = patients.filter((p) => p.isAdmitted).length;
  const bookedCount = appointments.filter((a) => a.status === 'BOOKED').length;

  if (loading) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
        <div className="flex items-center justify-center h-64 text-gray-400">
          Loading dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to the Hospital Management System</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
        <StatCard
          title="Total Patients"
          value={patients.length}
          trend="+5.2%"
          trendUp
          icon={<User className="w-5 h-5 text-medical-600" />}
        />
        <StatCard
          title="Total Doctors"
          value={doctors.length}
          trend="+2.1%"
          trendUp
          icon={<UserCircle className="w-5 h-5 text-medical-600" />}
        />
        <StatCard
          title="Admitted Patients"
          value={admittedCount}
          icon={<User className="w-5 h-5 text-medical-600" />}
        />
        <StatCard
          title="Booked Appointments"
          value={bookedCount}
          trend="+12%"
          trendUp
          icon={<Calendar className="w-5 h-5 text-medical-600" />}
        />
        <StatCard
          title="Departments"
          value={new Set(doctors.map((d) => d.department)).size}
          icon={<Activity className="w-5 h-5 text-medical-600" />}
        />
        <StatCard
          title="Completed Today"
          value={appointments.filter((a) => a.status === 'COMPLETED').length}
          icon={<TrendingUp className="w-5 h-5 text-medical-600" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between p-4 pb-2">
              <CardTitle className="text-sm font-medium">Recent Appointments</CardTitle>
              <Link to="/appointments" className="text-sm text-medical-600 hover:underline">
                View all
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">ID</th>
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Patient</th>
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Doctor</th>
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {appointments.slice(0, 5).map((a) => (
                      <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{a.id}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{a.patientId}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{a.doctorId}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{a.date}</td>
                        <td className="px-4 py-3 text-sm">
                          <span
                            className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                              a.status === 'BOOKED'
                                ? 'bg-blue-100 text-blue-700'
                                : a.status === 'COMPLETED'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {a.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {appointments.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                          No appointments found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-2">
                <Link
                  to="/patients"
                  className="block px-4 py-3 text-sm text-medical-600 hover:bg-medical-50 rounded-lg transition-colors border-b border-gray-50 last:border-0"
                >
                  Manage Patients
                </Link>
                <Link
                  to="/doctors"
                  className="block px-4 py-3 text-sm text-medical-600 hover:bg-medical-50 rounded-lg transition-colors border-b border-gray-50 last:border-0"
                >
                  Manage Doctors
                </Link>
                <Link
                  to="/appointments"
                  className="block px-4 py-3 text-sm text-medical-600 hover:bg-medical-50 rounded-lg transition-colors border-b border-gray-50 last:border-0"
                >
                  Book Appointment
                </Link>
                <Link
                  to="/billing"
                  className="block px-4 py-3 text-sm text-medical-600 hover:bg-medical-50 rounded-lg transition-colors"
                >
                  View Billing
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
