import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function AdminDashboard({ auth, totalStudents, activeCourses, pendingRequests }) {
    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Admin Center" />
            <div className="p-8 max-w-7xl mx-auto bg-slate-50 min-h-screen">
                {/* 1. TOP CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-[24px] shadow-sm border-l-8 border-blue-600">
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Total Mahasiswa</p>
                        <h4 className="text-3xl font-black text-slate-800 mt-1">{totalStudents}</h4>
                    </div>
                    <div className="bg-white p-6 rounded-[24px] shadow-sm border-l-8 border-emerald-600">
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Matkul Aktif</p>
                        <h4 className="text-3xl font-black text-slate-800 mt-1">{activeCourses}</h4>
                    </div>
                    <div className="bg-white p-6 rounded-[24px] shadow-sm border-l-8 border-orange-500">
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Pending Request</p>
                        <h4 className="text-3xl font-black text-orange-600 mt-1">{pendingRequests}</h4>
                    </div>
                    <div className="bg-white p-6 rounded-[24px] shadow-sm border-l-8 border-purple-600">
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Sistem</p>
                        <h4 className="text-xl font-black text-purple-600 mt-2 uppercase italic tracking-tighter text-shadow-sm">ONLINE</h4>
                    </div>
                </div>

                {/* 2. MAIN CONTENT AREA */}
                <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 p-10">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="font-black text-xl italic uppercase border-l-8 border-blue-600 pl-4 tracking-tighter">Kelola Kurikulum TI</h3>
                        <button className="px-6 py-3 bg-blue-600 text-white rounded-[18px] font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-100">
                            + Tambah Matkul
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-slate-400 text-[10px] font-black uppercase border-b border-slate-50 pb-4">
                                    <th className="pb-6">Mata Kuliah</th>
                                    <th className="pb-6">Semester</th>
                                    <th className="pb-6 text-center">Status Deteksi</th>
                                    <th className="pb-6 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm font-bold text-slate-600">
                                {[1, 2, 3].map((i) => (
                                    <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-all">
                                        <td className="py-6 font-black text-slate-800 uppercase italic">Cloud Architecture & Security</td>
                                        <td className="py-6 text-blue-600">Semester 6</td>
                                        <td className="py-6 text-center">
                                            <span className="px-4 py-2 bg-red-100 text-red-600 rounded-full text-[9px] font-black uppercase tracking-tighter">Terdeteksi Bentrok</span>
                                        </td>
                                        <td className="py-6 text-right">
                                            <button className="px-4 py-2 bg-slate-100 hover:bg-blue-600 hover:text-white rounded-xl transition-all font-black text-[10px] uppercase tracking-widest">Edit</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}