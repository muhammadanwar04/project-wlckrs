<?php

namespace App\Http\Controllers;

use App\Models\Subject;
use App\Models\User;
use App\Models\Enrollment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard', [
            'allSubjects' => Subject::orderBy('semester')->get(),
            'allUsers' => User::where('role', 'user')->get(),
            'enrollments' => Enrollment::with(['user', 'subject'])->get(),
        ]);
    }

    public function updateSubject(Request $request, $id)
    {
        $request->validate([
            'day' => 'required|string',
            'start_time' => 'required',
            'end_time' => 'required',
        ]);

        $subject = Subject::findOrFail($id);
        $subject->update($request->only('day', 'start_time', 'end_time'));

        return back()->with('success', 'Jadwal mata kuliah berhasil diperbarui!');
    }
}