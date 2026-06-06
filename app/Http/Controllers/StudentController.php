<?php

namespace App\Http\Controllers;

use App\Models\Subject;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class StudentController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        if ($user->subjects()->count() == 0) {
            $limitSks = match (true) {
                $user->semester <= 2 => 24,
                $user->semester <= 4 => 20,
                $user->semester <= 6 => 17,
                default => 10,
            };

            $defaultIds = [];
            $currentSks = 0;
            $subs = Subject::where('semester', $user->semester)->get();
            
            foreach($subs as $s) {
                if ($currentSks + $s->sks <= $limitSks) {
                    $defaultIds[] = $s->id;
                    $currentSks += $s->sks;
                }
            }
            $user->subjects()->attach($defaultIds);
        }

        $mySubjects = $user->subjects()->get();
        
        $upperSubjects = collect();
        if ($user->semester >= 3 && $user->semester <= 6) {
            $upperSubjects = Subject::where('semester', $user->semester + 2)->get()->map(function($s) use ($mySubjects) {
                $s->is_bentrok = $mySubjects->where('day', $s->day)->where('time', $s->time)->count() > 0;
                return $s;
            });
        }

        $days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
        $chartData = collect($days)->map(fn($d) => [
            'day' => $d,
            'count' => $mySubjects->where('day', $d)->count()
        ]);

        return Inertia::render('Dashboard', [
            'mySubjects' => $mySubjects,
            'availableSubjects' => $upperSubjects,
            'totalSks' => $mySubjects->sum('sks'),
            'chartData' => $chartData
        ]);
    }

    public function take($id) {
        $user = Auth::user();
        $sub = Subject::findOrFail($id);
        if ($user->subjects()->sum('sks') + $sub->sks > 24) return back()->with('error', 'Limit 24 SKS!');
        $user->subjects()->syncWithoutDetaching([$id]);
        return back()->with('success', 'Mata kuliah ditambahkan.');
    }

    public function cancel($id) {
        Auth::user()->subjects()->detach($id);
        return back()->with('success', 'Mata kuliah dilepas.');
    }
}