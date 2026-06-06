<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::where('role', 'student')->delete();

        User::updateOrCreate(
            ['username' => 'adminweb@user'],
            [
                'name' => 'Administrator Web',
                'password' => Hash::make('admin1'),
                'role' => 'admin',
                'nim' => 'ADMIN001',
                'semester' => 1
            ]
        );

        $this->call([
            SubjectSeeder::class,
        ]);
    }
}