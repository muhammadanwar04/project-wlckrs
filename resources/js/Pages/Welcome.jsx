import { Link, Head } from '@inertiajs/react';
import { ChevronRight, ShieldCheck, Zap, Globe, Layout, UserPlus, LogIn } from 'lucide-react';

export default function Welcome() {
    return (
        <div className="bg-[#F8FAFC] min-h-screen selection:bg-blue-600 selection:text-white font-['Plus_Jakarta_Sans',sans-serif] overflow-hidden relative">
            <Head title="Welcome | WLCKRS Academy" />

            {/* Background Ornaments */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]"></div>
                <div className="absolute inset-0 opacity-[0.4]" 
                     style={{ backgroundImage: `radial-gradient(#3b82f6 0.5px, transparent 0.5px)`, backgroundSize: '24px 24px' }}>
                </div>
            </div>

            {/* Navigation */}
            <nav className="relative z-20 flex justify-between items-center px-8 py-8 max-w-7xl mx-auto">
                <div className="flex items-center gap-4 group cursor-default">
                    <div className="relative">
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-600/30 transition-all duration-700 group-hover:rotate-[360deg]">
                            <span className="text-white font-black text-2xl italic pr-0.5">W</span>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-sm">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex items-baseline leading-none px-1 overflow-visible">
                            <span className="text-blue-950 font-black tracking-tighter text-3xl italic uppercase">WL</span>
                            <span className="text-blue-600 font-extralight tracking-tighter text-3xl italic uppercase">CKRS</span>
                            <span className="text-blue-500 font-black text-3xl ml-0.5">.</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold tracking-[0.4em] leading-none mt-1.5 uppercase pl-1">Academic Ecosystem</span>
                    </div>
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <Link href={route('login')} className="text-blue-600 font-bold text-sm px-6 py-2 hover:text-blue-800 transition-all">
                        SIGN IN
                    </Link>
                    <Link href={route('register')} className="bg-blue-600 text-white font-bold text-sm px-8 py-3 rounded-2xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:-translate-y-1 transition-all">
                        CREATE ACCOUNT
                    </Link>
                </div>
            </nav>

            <main className="relative z-10 max-w-7xl mx-auto px-8 pt-12 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                
                {/* Left Content */}
                <div className="lg:col-span-7 space-y-10">
                    <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-5 py-2.5 rounded-full">
                        <Zap size={16} className="text-blue-600 fill-blue-600 animate-pulse" />
                        <span className="text-blue-600 text-[11px] font-black uppercase tracking-[0.2em]">B1 Class Exclusive Access</span>
                    </div>

                    {/* FIXED: Generation Text not cutting anymore */}
                    <h1 className="text-blue-950 text-5xl lg:text-7xl font-black leading-[1.1] tracking-tighter overflow-visible">
                        THE NEXT <br />
                        <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 italic py-2 pr-10 tracking-tight">
                            GENERATION
                        </span> <br />
                        KRS SYSTEM.
                    </h1>

                    <p className="text-slate-500 text-xl max-w-xl leading-relaxed font-medium">
                        Platform manajemen akademik yang didesain untuk presisi. Kelola mata kuliah, pantau jadwal, dan ambil <span className="text-blue-600 font-bold underline decoration-blue-200 underline-offset-4">Semester Atas</span> tanpa bentrok.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 pt-4">
                        <Link
                            href={route('login')}
                            className="group flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-[24px] font-black transition-all shadow-2xl shadow-blue-600/40 hover:scale-105 active:scale-95"
                        >
                            <span className="italic uppercase tracking-widest text-xs">Access Portal</span>
                            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        
                        <div className="flex items-center gap-5 px-4 group cursor-help">
                            <div className="flex -space-x-3">
                                {[1,2,3,4].map(i => (
                                    <div key={i} className="w-11 h-11 rounded-full border-4 border-white bg-blue-100 flex items-center justify-center text-[10px] font-black text-blue-600 shadow-sm">
                                        {i}
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-blue-950 font-black text-lg leading-none tracking-tight">240+ Members</span>
                                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Verified Students</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Content */}
                <div className="lg:col-span-5 relative">
                    <div className="relative">
                        <div className="relative z-20 bg-white border border-blue-50 rounded-[60px] p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.06)] backdrop-blur-sm overflow-hidden group">
                            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                                <Globe size={180} className="text-blue-900 rotate-12" />
                            </div>

                            <div className="relative z-10 space-y-10">
                                <div className="space-y-3">
                                    <div className="w-16 h-1 w-1 bg-blue-600 rounded-full"></div>
                                    <h3 className="text-blue-950 text-3xl font-black uppercase italic tracking-tighter leading-[1.1] pr-4">Secure <br/>Entry Point</h3>
                                    <p className="text-slate-400 text-sm font-medium">Lakukan otentikasi identitas untuk masuk ke ruang lingkup akademik digital Anda.</p>
                                </div>

                                <div className="grid grid-cols-1 gap-4">
                                    <Link href={route('login')} className="flex items-center justify-between bg-blue-50/50 hover:bg-blue-600 hover:text-white p-5 rounded-3xl border border-blue-100/50 transition-all group/btn">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 group-hover/btn:rotate-12 transition-transform shadow-sm">
                                                <LogIn size={20} />
                                            </div>
                                            <span className="font-black text-xs uppercase tracking-widest italic">Sign In Portal</span>
                                        </div>
                                        <ChevronRight size={18} />
                                    </Link>

                                    <Link href={route('register')} className="flex items-center justify-between bg-white hover:bg-slate-50 p-5 rounded-3xl border border-slate-200/60 transition-all group/btn shadow-sm">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 group-hover/btn:rotate-12 transition-transform">
                                                <UserPlus size={20} />
                                            </div>
                                            <span className="font-black text-xs uppercase tracking-widest text-slate-600 italic">New Student</span>
                                        </div>
                                        <ChevronRight size={18} className="text-slate-400" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Floating Decorative Elements */}
                        <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-600 rounded-3xl rotate-12 z-10 shadow-2xl shadow-blue-600/20"></div>
                        <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-white rounded-[40px] z-10 shadow-xl border border-blue-50 flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-blue-600 font-black text-2xl tracking-tighter italic px-1">B1</p>
                                <p className="text-slate-400 text-[8px] font-black uppercase tracking-widest leading-none">Class Code</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 max-w-7xl mx-auto px-8 py-12 border-t border-slate-200/60 flex flex-col md:flex-row justify-between items-center gap-8">
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em]">
                    &copy; 2026 WLCKRS ACADEMY ECOSYSTEM
                </p>
                <div className="flex items-center gap-2 px-4 overflow-visible">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div>
                    <span className="text-blue-900 font-black text-xs uppercase italic tracking-tighter pr-2">System Operational</span>
                </div>
            </footer>
        </div>
    );
}