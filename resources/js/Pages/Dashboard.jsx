import React, { useEffect } from 'react';
import { Head, router, usePage, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Toaster, toast } from 'react-hot-toast';
import { Trash2, Printer, BookOpen, LayoutDashboard, Calendar } from 'lucide-react';

export default function Dashboard({ auth, mySubjects = [], availableSubjects = [], totalSks = 0, chartData = [] }) {
    const { flash } = usePage().props;

    useEffect(() => { 
        if (flash?.success) toast.success(flash.success); 
        if (flash?.error) toast.error(flash.error); 
    }, [flash]);

    const handleAction = (id, type) => {
        router.post(`/subjects/${id}/${type}`, {}, { 
            preserveScroll: true,
            onStart: () => toast.loading('Memproses...'),
            onFinish: () => toast.dismiss(),
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2 opacity-60">
                        <LayoutDashboard size={18} />
                        <h2 className="font-bold text-sm uppercase tracking-widest text-gray-800 leading-tight">Ringkasan Akademik</h2>
                    </div>
                    {/* Branding Dashboard Header */}
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-black text-[10px]">W</div>
                        <span className="font-bold text-slate-900 tracking-tighter">WLCKRS.</span>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard | WLCKRS" />
            <Toaster position="top-right" />
            
            <div className="bg-[#F8FAFC] min-h-screen">
                <div className="max-w-7xl mx-auto p-6 md:p-10 space-y-10">
                    
                    {/* Banner Utama */}
                    <div className="relative overflow-hidden bg-white border border-slate-200 rounded-[32px] p-8 md:p-10 shadow-sm transition-all group hover:shadow-md">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-blue-600/10 transition-colors"></div>
                        
                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                            <div className="text-center md:text-left space-y-2">
                                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Portal KRS Mahasiswa</h1>
                                <div className="flex flex-wrap justify-center md:justify-start gap-3 items-center">
                                    <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider">{auth.user.name}</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="text-slate-500 font-semibold text-xs uppercase tracking-widest">ID: {auth.user.username}</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="text-slate-500 font-semibold text-xs uppercase tracking-widest">Semester {auth.user.semester}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                <div className="text-center px-4 border-r border-slate-200">
                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1 text-nowrap">SKS Terdaftar</p>
                                    <p className="text-3xl font-bold text-slate-900">{totalSks}<span className="text-sm text-slate-400 font-medium">/24</span></p>
                                </div>
                                <button onClick={() => window.print()} className="p-4 bg-white text-slate-600 border border-slate-200 rounded-2xl hover:text-blue-600 transition-all print:hidden group-hover:border-blue-200">
                                    <Printer size={20} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-12 gap-8">
                        {/* Grafik Analitik */}
                        <div className="col-span-12 lg:col-span-7 bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                            <div className="flex items-center gap-3 mb-10">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><Calendar size={20}/></div>
                                <h3 className="font-bold text-slate-800 text-lg tracking-tight">Analitik Jadwal Kuliah</h3>
                            </div>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15}/>
                                                <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 600, fill: '#94a3b8'}} dy={10} />
                                        <YAxis hide />
                                        <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                                        <Area type="monotone" dataKey="count" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Daftar KRS Terdaftar */}
                        <div className="col-span-12 lg:col-span-5 bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 max-h-[460px] flex flex-col">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-600/20"><BookOpen size={20}/></div>
                                <h3 className="font-bold text-slate-800 text-lg tracking-tight">KRS Terdaftar</h3>
                            </div>
                            <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                                {mySubjects.length > 0 ? mySubjects.map(s => (
                                    <div key={s.id} className="group flex justify-between items-center p-5 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-bold text-blue-600 shadow-sm text-xs">{s.sks}</div>
                                            <div>
                                                <p className="font-bold text-slate-800 text-xs uppercase tracking-wide">{s.name}</p>
                                                <p className="text-[10px] font-semibold text-slate-400 mt-1 uppercase tracking-widest">{s.day} • {s.room}</p>
                                            </div>
                                        </div>
                                        <button onClick={() => handleAction(s.id, 'cancel')} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                )) : (
                                    <div className="text-center py-10 opacity-40 italic text-sm font-semibold">Belum ada mata kuliah yang diambil</div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Penawaran Mata Kuliah */}
                    <section className="space-y-8 pb-10">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                                <span className="w-10 h-1.5 bg-blue-600 rounded-full"></span> 
                                Penawaran Mata Kuliah
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {availableSubjects.map(s => (
                                <div key={s.id} className={`p-8 rounded-[32px] border transition-all flex flex-col justify-between h-[280px] ${s.is_bentrok ? 'bg-slate-50 border-slate-100 grayscale opacity-60' : 'bg-white border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2'}`}>
                                    <div>
                                        <div className="flex justify-between items-start mb-6">
                                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest ${s.is_bentrok ? 'bg-red-50 text-red-500' : 'bg-blue-600 text-white'}`}>
                                                {s.is_bentrok ? 'Bentrok' : `Smt ${s.semester}`}
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-400">{s.room}</span>
                                        </div>
                                        <h4 className="font-bold text-slate-800 text-[15px] mb-2 uppercase tracking-tight">{s.name}</h4>
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{s.day} • {s.time}</p>
                                    </div>
                                    {!s.is_bentrok && (
                                        <button 
                                            onClick={() => handleAction(s.id, 'take')} 
                                            disabled={totalSks >= 24}
                                            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-[10px] tracking-[0.2em] hover:bg-blue-600 transition-all shadow-md active:scale-95 disabled:opacity-30"
                                        >
                                            AMBIL MATA KULIAH
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}