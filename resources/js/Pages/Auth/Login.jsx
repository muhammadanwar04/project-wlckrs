import React, { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Toaster, toast } from 'react-hot-toast';
import { Lock, User, ChevronLeft, ArrowRight } from 'lucide-react';

export default function Login({ flash }) {
    const { data, setData, post, processing, errors } = useForm({ username: '', password: '' });

    useEffect(() => {
        if (errors.username) toast.error(errors.username);
        if (errors.password) toast.error(errors.password);
        if (flash?.error) toast.error(flash.error);
        if (flash?.success) toast.success(flash.success);
    }, [errors, flash]);

    const submit = (e) => { e.preventDefault(); post(route('login')); };

    return (
        <div className="bg-[#F1F5F9] min-h-screen font-['Plus_Jakarta_Sans',sans-serif] flex items-center justify-center p-6">
            <Head title="Masuk | WLCKRS" />
            <Toaster position="top-right" />

            <div className="w-full max-w-[850px] grid grid-cols-1 md:grid-cols-2 bg-white rounded-[32px] shadow-[0_30px_60px_rgba(0,0,0,0.08)] overflow-hidden border border-slate-100">
                
                {/* Bagian Kiri: Form */}
                <div className="p-10 md:p-14 flex flex-col justify-center">
                    <div className="mb-8">
                        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-all mb-6">
                            <ChevronLeft size={16} /><span className="text-xs font-bold uppercase tracking-widest">Kembali</span>
                        </Link>
                        <h1 className="text-slate-900 text-3xl font-bold tracking-tight mb-2">Selamat Datang</h1>
                        <p className="text-slate-500 text-sm">Gunakan kredensial Anda untuk masuk.</p>
                    </div>

                    <form onSubmit={submit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Username / NIM</label>
                            <div className="relative group">
                                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input 
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 text-[15px] font-medium focus:border-blue-400 focus:bg-white transition-all outline-none placeholder:text-slate-300" 
                                    placeholder="Masukkan NIM Anda"
                                    value={data.username}
                                    onChange={e => setData('username', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Kata Sandi</label>
                            <div className="relative group">
                                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input 
                                    type="password"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 text-[15px] font-medium focus:border-blue-400 focus:bg-white transition-all outline-none placeholder:text-slate-300" 
                                    placeholder="••••••••"
                                    value={data.password}
                                    onChange={e => setData('password', e.target.value)}
                                />
                            </div>
                        </div>
                        <button disabled={processing} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 mt-2">
                            Masuk Portal <ArrowRight size={18} />
                        </button>
                    </form>
                </div>

                {/* Bagian Kanan: Visual Branding */}
                <div className="hidden md:flex bg-blue-600 flex-col justify-center items-center text-center p-12 relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100px]"></div>
                    <div className="relative z-10 space-y-6">
                        <h2 className="text-white text-4xl font-bold tracking-tight">Halo, Mahasiswa!</h2>
                        <p className="text-blue-100/80 text-sm leading-relaxed max-w-[240px] mx-auto font-medium">
                            Belum memiliki akun? Silakan daftar untuk mulai mengelola KRS Anda.
                        </p>
                        <Link href={route('register')} className="inline-block border border-white/30 bg-white/10 text-white px-10 py-3 rounded-xl font-bold text-xs tracking-widest hover:bg-white hover:text-blue-600 transition-all backdrop-blur-sm">
                            Daftar Sekarang
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}