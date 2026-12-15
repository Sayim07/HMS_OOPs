import { useEffect, useState } from 'react';
import { patientApi, Patient } from '@/services/api';
import { Search, FileText } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export function Billing() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const res = await patientApi.getAll();
      setPatients(res.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  const handleViewBill = async (id: string) => {
    try {
      const res = await patientApi.getBill(id);
      const patient = patients.find((p) => p.id === id)!;
      setSelectedPatient({
        ...patient,
        ...res.data,
      });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load bill');
    }
  };

  const filtered = patients.filter(
    (p) =>
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Billing</h1>
        <div className="flex items-center justify-center h-64 text-gray-400">
          Loading billing data...
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Billing & Invoices</h1>
        <p className="text-gray-600">Generate and view patient bills</p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by patient ID or name..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-medical-500 outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm font-medium">Patient List ({filtered.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">ID</th>
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Name</th>
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Disease</th>
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Total Bill</th>
                      <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filtered.map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{p.id}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{p.name}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{p.disease}</td>
                        <td className="px-4 py-3 text-sm">
                          <span
                            className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                              p.isAdmitted
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {p.isAdmitted ? 'Admitted' : 'Outpatient'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          ₹{(
                            (p.isAdmitted ? p.daysAdmitted * p.dailyRoomRate : 0) +
                            p.medicineCharges +
                            p.labCharges
                          ).toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <button
                            onClick={() => handleViewBill(p.id)}
                            className="text-sm text-medical-600 hover:underline"
                          >
                            View Bill <FileText className="w-3 h-3 ml-1" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                          No patients found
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
          {selectedPatient && (
            <Card>
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm font-medium">Invoice</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Patient ID</span>
                    <span className="text-sm font-medium">{selectedPatient.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Patient Name</span>
                    <span className="text-sm font-medium">{selectedPatient.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Disease</span>
                    <span className="text-sm font-medium">{selectedPatient.disease}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Assigned Doctor</span>
                    <span className="text-sm font-medium">{selectedPatient.assignedDoctorId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Admission Status</span>
                    <span className="text-sm font-medium">
                      {selectedPatient.isAdmitted ? 'Admitted' : 'Outpatient'}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 mt-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Room Charges</span>
                      <span>
                        ₹{selectedPatient.isAdmitted
                          ? selectedPatient.daysAdmitted * selectedPatient.dailyRoomRate
                          : 0
                        }
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Medicine Charges</span>
                      <span>₹{selectedPatient.medicineCharges}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Lab Charges</span>
                      <span>₹{selectedPatient.labCharges}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between font-bold text-lg">
                      <span>Total Amount</span>
                      <span>
                      ₹{(
                        (selectedPatient.isAdmitted
                          ? selectedPatient.daysAdmitted * selectedPatient.dailyRoomRate
                          : 0) +
                        selectedPatient.medicineCharges +
                        selectedPatient.labCharges
                      ).toFixed(2)}
                    </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
