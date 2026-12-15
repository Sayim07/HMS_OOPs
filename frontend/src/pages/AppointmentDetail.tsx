import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { appointmentApi, patientApi, doctorApi, Appointment, Patient, Doctor } from '@/services/api';
import { ChevronLeft, Calendar, User, UserCircle, Clock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export function AppointmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [patient, setPatient] = useState<Patient | null>(null);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    loadData();
  }, [id, navigate]);

  const loadData = async () => {
    if (!id) return;
    try {
      const res = await appointmentApi.getById(id);
      setAppointment(res.data as Appointment);

      const [pRes, dRes] = await Promise.all([
        patientApi.getById(res.data.patientId),
        doctorApi.getById(res.data.doctorId),
      ]);
      setPatient(pRes.data as Patient);
      setDoctor(dRes.data as Doctor);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Appointment not found');
      navigate('/appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (status: string) => {
    if (!appointment) return;
    try {
      await appointmentApi.updateStatus(appointment.id, status);
      toast.success(`Appointment status updated to ${status}`);
      loadData();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!appointment) return;
    if (!window.confirm('Are you sure you want to delete this appointment?')) return;
    try {
      await appointmentApi.delete(appointment.id);
      toast.success('Appointment deleted');
      navigate('/appointments');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete appointment');
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64 text-gray-400">
          Loading appointment details...
        </div>
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64 text-gray-400">
          Appointment not found
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => navigate('/appointments')}
          className="text-sm text-medical-600 hover:underline flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900 ml-4">Appointment Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Appointment #{appointment.id}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Appointment ID</span>
                    <span className="text-sm font-medium">{appointment.id}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Patient</span>
                    <span className="text-sm font-medium">
                      {patient?.name || appointment.patientId}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Doctor</span>
                    <span className="text-sm font-medium">
                      {doctor?.name || appointment.doctorId}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Date</span>
                    <span className="text-sm font-medium">{appointment.date}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Time Slot</span>
                    <span className="text-sm font-medium">{appointment.timeSlot}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Reason</span>
                    <span className="text-sm font-medium">{appointment.reason}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status</span>
                    <span
                      className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                        appointment.status === 'BOOKED'
                          ? 'bg-blue-100 text-blue-700'
                          : appointment.status === 'COMPLETED'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Update Status
                    </label>
                    <select
                      value={appointment.status}
                      onChange={(e) => handleStatusChange(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 outline-none"
                    >
                      <option value="BOOKED">Booked</option>
                      <option value="COMPLETED">Completed</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium">Actions</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                {patient && doctor && (
                  <>
                    <Link
                      to={`/patients/${patient.id}`}
                      className="block px-4 py-3 text-sm text-medical-600 hover:bg-medical-50 rounded-lg transition-colors border-b border-gray-50 last:border-0"
                    >
                      <User className="w-4 h-4 mr-2" /> View Patient
                    </Link>
                    <Link
                      to={`/doctors/${doctor.id}`}
                      className="block px-4 py-3 text-sm text-medical-600 hover:bg-medical-50 rounded-lg transition-colors border-b border-gray-50 last:border-0"
                    >
                      <UserCircle className="w-4 h-4 mr-2" /> View Doctor
                    </Link>
                  </>
                )}
                <button
                  onClick={handleDelete}
                  className="w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
                >
                  Delete Appointment
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
