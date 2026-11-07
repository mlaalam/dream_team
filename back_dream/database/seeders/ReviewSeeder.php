<?php

namespace Database\Seeders;

use App\Models\Review;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ReviewSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Review::create([ 
            'name' => 'Michael Miller',
            'role' => 'E-commerce Founder',
            'avatar' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
            'rating' => 5,
            'review_date' => '2026-10-02',
            'comment' => 'Exceptional service from Maarrach LLC! They delivered our full-stack application ahead of schedule and the design quality is outstanding.',
        ]);

        Review::create([
            'name' => 'Sarah Jenkins',
            'role' => 'Marketing Manager',
            'avatar' => 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
            'rating' => 5,
            'review_date' => '2026-09-28',
            'comment' => 'Super professional team. The custom features they integrated into our platform saved us dozens of hours every week.',
        ]);

        Review::create([
            'name' => 'David Smith',
            'role' => 'CEO at TechStart',
            'avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
            'rating' => 4,
            'review_date' => '2026-09-15',
            'comment' => 'Great experience working together. Good communication and fast delivery times on all subscription tasks.',
        ]);
    }
}
