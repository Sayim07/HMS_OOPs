import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { doctorApi, Doctor } from '@/services/api';
import { Search, Plus, ChevronRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export function Doctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const res = searchQuery
        ? await doctorApi.search(searchQuery)
        : await doctorApi.getAll();
      setDoctors(res.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const filtered = doctors.filter(
    (d) =>
      d.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Doctors</h1>
        <div className="flex items-center justify-center h-64 text-gray-400">
          Loading doctors...
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Doctors</h1>
          <p className="text-gray-600">Manage doctor records</p>
        </div>
        <Link
          to="/doctors/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-medical-600 text-white text-sm font-medium rounded-lg hover:bg-medical-700 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Doctor
        </Link>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by ID, name, specialization, or department..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-500 focus:border-medical-500 outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Card>
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-sm font-medium">Doctor List ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">ID</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Age / Gender</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Specialization</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Department</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Experience</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Fee</th>
                  <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{d.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{d.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {d.age} / {d.gender}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{d.specialization}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{d.department}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{d.experienceYears} yrs</td>
                    <td className="px-4 py-3 text-sm text-gray-600">₹{d.consultationFee}</td>
                    <td className="px-4 py-3 text-sm">
                      <Link
                        to={`/doctors/${d.id}`}
                        className="text-sm text-medical-600 hover:underline"
                      >
                        View <ChevronRight className="w-3 h-3 ml-1" />
                      </Link>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                      No doctors found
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
