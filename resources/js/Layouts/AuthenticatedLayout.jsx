import { Link } from '@inertiajs/react';

export default function AuthenticatedLayout({ user, children }) {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Navbar Atas */}
            <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black italic">W</div>
                        <span className="text-xl font-black text-slate-800 italic uppercase">L C K R S.</span>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-black text-slate-800 leading-none">{user.name}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Smt {user.semester} • {user.nim}</p>
                        </div>
                        
                        {/* Tombol Logout Penting */}
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="bg-red-50 text-red-600 px-6 py-2.5 rounded-2xl text-xs font-black uppercase hover:bg-red-600 hover:text-white transition-all shadow-sm"
                        >
                            Logout
                        </Link>
                    </div>
                </div>
            </nav>

            <main>{children}</main>
        </div>
    );
}