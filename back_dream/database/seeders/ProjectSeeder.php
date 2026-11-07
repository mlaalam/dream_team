<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $project = Project::create([
            'title' => 'Orvanica E-commerce Store',
            'category' => 'Shopify / E-commerce',
            'description' => 'Full Shopify store setup with responsive design, custom theme adjustments, and payment integration.',
            'image' => '/images/Orvanica.webp',
            'demo_url' => 'https://orvanica.com',
            'technologies' => ['Shopify', 'Liquid', 'SEO', 'Responsive'],
        ]);
    }
}
