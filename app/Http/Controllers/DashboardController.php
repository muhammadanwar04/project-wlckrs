<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        
        if($user->role === 'admin') {
            return Inertia::render('Admin/Dashboard');
        }

        $mySemester = $user->current_semester ?? 1;

        $roster = DB::table('courses')->where('semester', $mySemester)->get();

        $upperSubjects = [];
        $canTakeUpper = in_array($mySemester, [3, 4, 5, 6]);
        
        if ($canTakeUpper) {
            $upperSubjects = DB::table('courses')->where('semester', $mySemester + 2)->get();
        }

        return Inertia::render('Dashboard', [
            'roster' => $roster,
            'upperSubjects' => $upperSubjects,
            'stats' => [
                'semester' => $mySemester,
                'current_sks' => $roster->sum('sks'),
                'max_sks' => 24,
                'can_take_upper' => $canTakeUpper
            ]
        ]);
    }

    public function enroll(Request $request)
    {
        return back()->with('message', 'Sukses mengambil mata kuliah!');
    }
}