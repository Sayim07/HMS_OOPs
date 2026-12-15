import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { doctorApi, Doctor } from '@/services/api';
import { UserCircle, ChevronLeft, Phone } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export function DoctorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    doctorApi
      .getById(id)
      .then((res) => setDoctor(res.data as Doctor))
      .catch((error: any) => {
        toast.error(error.response?.data?.message || 'Doctor not found');
        navigate('/doctors');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64 text-gray-400">
          Loading doctor details...
        </div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64 text-gray-400">
          Doctor not found
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => navigate('/doctors')}
          className="text-sm text-medical-600 hover:underline flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900 ml-4">Doctor Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <UserCircle className="w-4 h-4" /> Dr. {doctor.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-medical-100 text-medical-600 flex items-center justify-center text-lg font-medium">
                    {doctor.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Dr. {doctor.name}</p>
                    <p className="text-xs text-gray-500">ID: {doctor.id}</p>
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{doctor.contactNumber}</span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase">Age</p>
                    <p className="text-sm font-medium">{doctor.age}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase">Gender</p>
                    <p className="text-sm font-medium">{doctor.gender}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase">Experience</p>
                    <p className="text-sm font-medium">{doctor.experienceYears} yrs</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase">Consultation Fee</p>
                    <p className="text-sm font-medium">₹{doctor.consultationFee}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-gray-500 uppercase mb-1">Specialization</p>
                  <p className="text-sm text-gray-600">{doctor.specialization}</p>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-gray-500 uppercase mb-1">Department</p>
                  <p className="text-sm text-gray-600">{doctor.department}</p>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-gray-500 uppercase mb-1">Qualification</p>
                  <p className="text-sm text-gray-600">{doctor.qualification}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                <Link
                  to="/appointments"
                  className="block px-4 py-3 text-sm text-medical-600 hover:bg-medical-50 rounded-lg transition-colors border-b border-gray-50 last:border-0"
                >
                  View Appointments
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
