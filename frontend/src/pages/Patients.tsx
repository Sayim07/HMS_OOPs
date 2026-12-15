import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { patientApi, Patient } from '@/services/api';
import { Search, Plus, ChevronRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export function Patients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const res = searchQuery
        ? await patientApi.search(searchQuery)
        : await patientApi.getAll();
      setPatients(res.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  const handleDischarge = async (id: string) => {
    if (!window.confirm('Are you sure you want to discharge this patient?')) return;
    try {
      await patientApi.discharge(id);
      toast.success('Patient discharged successfully');
      loadPatients();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to discharge patient');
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
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Patients</h1>
        <div className="flex items-center justify-center h-64 text-gray-400">
          Loading patients...
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
          <p className="text-gray-600">Manage patient records</p>
        </div>
        <Link
          to="/patients/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-medical-600 text-white text-sm font-medium rounded-lg hover:bg-medical-700 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Patient
        </Link>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by ID or name..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-medical-500 outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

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
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Age / Gender</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Contact</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Disease</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Blood</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Doctor</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{p.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{p.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {p.age} / {p.gender}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{p.contactNumber}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{p.disease}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{p.bloodGroup}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{p.assignedDoctorId}</td>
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
                    <td className="px-4 py-3 text-sm">
                      <div className="flex gap-2">
                        <Link
                          to={`/patients/${p.id}`}
                          className="text-sm text-medical-600 hover:underline"
                        >
                          View <ChevronRight className="w-3 h-3 ml-1" />
                        </Link>
                        {p.isAdmitted && (
                          <button
                            onClick={() => handleDischarge(p.id)}
                            className="text-sm text-red-600 hover:underline"
                          >
                            Discharge
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={9} className="px-4 py-8 text-center text-gray-500">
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
  );
}
