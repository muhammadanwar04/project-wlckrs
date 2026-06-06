<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Subject;

class SubjectSeeder extends Seeder
{
    public function run()
    {
        $itSubjects = [
            1 => ['Algoritma & Pemrograman', 'Pengantar IT', 'Matematika Diskrit', 'Sistem Digital', 'B. Inggris IT', 'Pendidikan Agama'],
            2 => ['Struktur Data', 'Arsitektur Komputer', 'Kalkulus', 'Sistem Operasi', 'Basis Data', 'Pancasila'],
            3 => ['Pemrograman Berorientasi Objek', 'Jaringan Komputer', 'Analisis Algoritma', 'Statistika', 'Rekayasa Perangkat Lunak'],
            4 => ['Pemrograman Web', 'Sistem Terdistribusi', 'Keamanan Informasi', 'Interaksi Manusia & Komputer', 'Grafika Komputer'],
            5 => ['Kecerdasan Buatan', 'Mobile Development', 'Cloud Computing', 'Data Mining'],
            6 => ['Internet of Things', 'Machine Learning', 'Etika Profesi', 'E-Business'],
            7 => ['Metodologi Penelitian', 'Technopreneurship', 'Kapita Selekta'],
            8 => ['Skripsi / Tugas Akhir', 'Magang / Internship']
        ];

        $days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
        $rooms = ['Ruangan 601', 'Ruangan 602', 'Lab 605', 'Lab 608', 'Ruangan 701', 'Ruangan 705'];

        foreach ($itSubjects as $semester => $names) {
            foreach ($names as $index => $baseName) {
                
                Subject::create([
                    'name' => "Teori $baseName",
                    'semester' => $semester,
                    'sks' => ($semester >= 7) ? 4 : 2,
                    'day' => $days[array_rand($days)],
                    'time' => '08:00 - 10:00',
                    'room' => $rooms[array_rand($rooms)],
                ]);

                if ($semester <= 6) {
                    Subject::create([
                        'name' => "Prak. $baseName",
                        'semester' => $semester,
                        'sks' => 1,
                        'day' => $days[array_rand($days)],
                        'time' => '10:30 - 12:30',
                        'room' => "Lab " . rand(605, 608),
                    ]);
                }
            }
        }
    }
}