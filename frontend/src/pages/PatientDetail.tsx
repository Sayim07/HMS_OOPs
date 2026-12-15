import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { patientApi, Patient } from '@/services/api';
import { User, ChevronLeft, CreditCard, Phone } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export function PatientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    patientApi
      .getById(id)
      .then((res) => setPatient(res.data as Patient))
      .catch((error: any) => {
        toast.error(error.response?.data?.message || 'Patient not found');
        navigate('/patients');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64 text-gray-400">
          Loading patient details...
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64 text-gray-400">
          Patient not found
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => navigate('/patients')}
          className="text-sm text-medical-600 hover:underline flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900 ml-4">Patient Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <User className="w-4 h-4" /> {patient.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-medical-100 text-medical-600 flex items-center justify-center text-lg font-medium">
                    {patient.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{patient.name}</p>
                    <p className="text-xs text-gray-500">ID: {patient.id}</p>
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{patient.contactNumber}</span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase">Age</p>
                    <p className="text-sm font-medium">{patient.age}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase">Gender</p>
                    <p className="text-sm font-medium">{patient.gender}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase">Blood Group</p>
                    <p className="text-sm font-medium">{patient.bloodGroup}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase">Disease</p>
                    <p className="text-sm font-medium">{patient.disease}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-gray-500 uppercase mb-1">Assigned Doctor</p>
                  <p className="text-sm text-gray-600">{patient.assignedDoctorId}</p>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-gray-500 uppercase mb-1">Room Type</p>
                  <p className="text-sm text-gray-600">{patient.roomType}</p>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-gray-500 uppercase mb-1">Admission Status</p>
                  <span
                    className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      patient.isAdmitted
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {patient.isAdmitted ? 'Admitted' : 'Outpatient / Discharged'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Billing Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Room Charges</span>
                  <span>
                    ${patient.isAdmitted ? patient.daysAdmitted * patient.dailyRoomRate : 0}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Medicine Charges</span>
                  <span>${patient.medicineCharges}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Lab Charges</span>
                  <span>${patient.labCharges}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between font-bold text-lg">
                  <span>Total Amount</span>
                  <span>
                    ${(
                      (patient.isAdmitted
                        ? patient.daysAdmitted * patient.dailyRoomRate
                        : 0) +
                      patient.medicineCharges +
                      patient.labCharges
                    ).toFixed(2)}
                  </span>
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
                <Link
                  to="/billing"
                  className="block px-4 py-3 text-sm text-medical-600 hover:bg-medical-50 rounded-lg transition-colors border-b border-gray-50 last:border-0"
                >
                  View Full Bill
                </Link>
                {patient.isAdmitted && (
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure you want to discharge this patient?')) {
                        patientApi.discharge(patient.id).then(() => {
                          toast.success('Patient discharged');
                          navigate('/patients');
                        });
                      }
                    }}
                    className="w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
                  >
                    Discharge Patient
                  </button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
