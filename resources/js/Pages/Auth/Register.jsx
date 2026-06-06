import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ChevronLeft, Check, User, ShieldCheck, Hash, AtSign } from 'lucide-react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '', 
        username: '', 
        semester: '1',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => { 
        e.preventDefault(); 
        post(route('register')); 
    };

    return (
        <div className="bg-[#F1F5F9] min-h-screen font-['Plus_Jakarta_Sans',sans-serif] flex items-center justify-center p-6">
            <Head title="Daftar | WLCKRS" />

            {/* Container disamakan dengan Login: max-w-[850px] */}
            <div className="w-full max-w-[850px] grid grid-cols-1 md:grid-cols-2 bg-white rounded-[32px] shadow-[0_30px_60px_rgba(0,0,0,0.08)] overflow-hidden border border-slate-100">
                
                {/* Bagian Kiri: Visual Branding (Sisi Biru) */}
                <div className="hidden md:flex bg-blue-600 flex-col justify-center items-center text-center p-10 relative">
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-tr-[100px]"></div>
                    <div className="relative z-10 space-y-6">
                        <h2 className="text-white text-4xl font-bold tracking-tight">Mari Bergabung!</h2>
                        <p className="text-blue-100/80 text-sm leading-relaxed max-w-[220px] mx-auto font-medium">
                            Sudah memiliki akun? Masuk untuk mengelola jadwal kuliah Anda.
                        </p>
                        <Link href={route('login')} className="inline-block border border-white/30 bg-white/10 text-white px-10 py-3 rounded-xl font-bold text-xs tracking-widest hover:bg-white hover:text-blue-600 transition-all backdrop-blur-sm">
                            Masuk Portal
                        </Link>
                    </div>
                </div>

                {/* Bagian Kanan: Form Pendaftaran */}
                <div className="p-10 md:p-12 flex flex-col justify-center">
                    <div className="mb-6">
                        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-all mb-4">
                            <ChevronLeft size={16} /><span className="text-xs font-bold uppercase tracking-widest">Beranda</span>
                        </Link>
                        <h1 className="text-slate-900 text-2xl font-bold tracking-tight mb-1">Buat Profil</h1>
                        <p className="text-slate-500 text-xs">Lengkapi data untuk akses akademik.</p>
                    </div>

                    <form onSubmit={submit} className="space-y-3.5">
                        {/* Nama Lengkap */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Nama Lengkap</label>
                            <div className="relative group">
                                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input 
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:border-blue-400 focus:bg-white transition-all outline-none" 
                                    placeholder="Nama Lengkap"
                                    value={data.name} 
                                    onChange={e => setData('name', e.target.value)}
                                    required
                                />
                            </div>
                            {errors.name && <p className="text-red-500 text-[10px] mt-1 ml-1 font-semibold">{errors.name}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            {/* Username */}
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Username</label>
                                <div className="relative group">
                                    <AtSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                    <input 
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:border-blue-400 focus:bg-white transition-all outline-none" 
                                        placeholder="User"
                                        value={data.username} 
                                        onChange={e => setData('username', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            {/* Semester */}
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Semester</label>
                                <div className="relative group">
                                    <Hash size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors z-10" />
                                    <select 
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:border-blue-400 focus:bg-white transition-all outline-none appearance-none relative"
                                        value={data.semester} 
                                        onChange={e => setData('semester', e.target.value)}
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                                            <option key={num} value={num}>Smt {num}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Kata Sandi */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Kata Sandi</label>
                            <div className="relative group">
                                <ShieldCheck size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input 
                                    type="password"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:border-blue-400 focus:bg-white transition-all outline-none" 
                                    placeholder="Min. 8 Karakter"
                                    value={data.password} 
                                    onChange={e => setData('password', e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Konfirmasi Kata Sandi */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Ulangi</label>
                            <div className="relative group">
                                <ShieldCheck size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input 
                                    type="password"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:border-blue-400 focus:bg-white transition-all outline-none" 
                                    placeholder="Konfirmasi"
                                    value={data.password_confirmation} 
                                    onChange={e => setData('password_confirmation', e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button 
                            disabled={processing} 
                            className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50 active:scale-[0.98]"
                        >
                            Daftar Sekarang <Check size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}