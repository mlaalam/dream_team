<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Service;
use App\Models\Pricing;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'id' => 1,
                'title' => 'Full-Stack Web & Software Development',
                'description' => 'Custom web development solutions tailored to your project scale and technology requirements.',
                'plan' => 'DEVELOPMENT',
                'image' => '/images/dev.webp',
                'currency' => 'USD',
            ],
            [
                'id' => 2,
                'title' => 'Graphic Design & Visual Branding',
                'description' => 'Professional graphic design services using Photoshop & Illustrator to elevate your brand visual identity.',
                'plan' => 'DESIGN',
                'image' => '/images/desg.webp',
                'currency' => 'USD',
            ],
            [
                'id' => 3,
                'title' => 'Social Media Graphics & Content',
                'description' => 'High-converting social media post designs and visuals tailored to boost engagement across platforms.',
                'plan' => 'SOCIAL',
                'image' => '/images/social.webp',
                'currency' => 'USD',
            ],
            [
                'id' => 4,
                'title' => 'Turnkey Dropshipping & Shopify Stores',
                'description' => 'End-to-end e-commerce solutions built to start selling online with automated supplier order fulfillment.',
                'plan' => 'DROPSHIPPING',
                'image' => '/images/drop.webp',
                'currency' => 'USD',
            ],
        ];

        foreach ($services as $service) {
            Service::updateOrCreate(
                ['id' => $service['id']],
                $service
            );
        }

        $pricing = [
            // Service 1
            [
                'service_id' => 1,
                'type' => 'WordPress & WooCommerce Site',
                'price' => 350,
                'currency' => 'USD',
                'delivery_time' => '5-7 Days',
                'description' => 'Fast and customizable website built with WordPress & Elementor Pro.',
                'details' => [
                    'Custom Theme Setup & Elementor Design',
                    'WooCommerce E-commerce Integration',
                    'Speed & Caching Optimization',
                    'Security Setup & SSL Configuration',
                    'Mobile Responsive Design',
                ],
            ],
            [
                'service_id' => 1,
                'type' => 'Custom React.js Frontend Application',
                'price' => 599,
                'currency' => 'USD',
                'delivery_time' => '7-10 Days',
                'description' => 'Modern, ultra-fast Single Page Application built with React.js & Tailwind CSS.',
                'details' => [
                    'React.js Single Page Application (SPA)',
                    'Tailwind CSS Responsive Design',
                    'State Management (Redux / Context API)',
                    'RESTful API Integration',
                    'High Performance & SEO Optimization',
                ],
            ],
            [
                'service_id' => 1,
                'type' => 'Full Custom App (React.js + Laravel API)',
                'price' => 1500,
                'currency' => 'USD',
                'delivery_time' => '15-30 Days',
                'description' => 'Complete enterprise web app with custom React frontend and Laravel API backend.',
                'details' => [
                    'React.js Interactive Frontend Dashboard',
                    'Laravel RESTful API Backend System',
                    'Database Design (MySQL)',
                    'Authentication & Role-Based Access',
                    'Deployment to VPS / Cloud Server',
                ],
            ],

            // Service 2
            [
                'service_id' => 2,
                'type' => 'Basic Plan',
                'price' => 39,
                'currency' => 'USD',
                'delivery_time' => '2-3 Days',
                'description' => 'Perfect for startups and side projects looking for a clean, professional launch.',
                'details' => [
                    '2 Unique Logo Concepts',
                    'Up to 3 Rounds of Revisions (on the selected concept)',
                    'High-Resolution Deliverables: PNG (transparent), JPG, and PDF',
                    'Fast Delivery: Ready within 2-3 business days',
                ],
            ],
            [
                'service_id' => 2,
                'type' => 'Pro Plan',
                'price' => 99,
                'currency' => 'USD',
                'delivery_time' => '3-5 Days',
                'description' => 'Designed for growing businesses seeking a strong and distinctive market presence.',
                'details' => [
                    '3 to 4 Creative Concepts (tailored to your industry and audience)',
                    'Unlimited Revisions (until you are 100% satisfied)',
                    'Complete Source & Vector Files: AI, EPS, SVG, PNG, JPG, and PDF',
                    'Color Palette & Typography: Official color codes & font guide',
                    '3D Real-World Mockups: Previews on business cards, apparel, and signage',
                    'Priority Support & Communication',
                ],
            ],
            [
                'service_id' => 2,
                'type' => 'Premium Brand Identity Plan',
                'price' => 199,
                'currency' => 'USD',
                'delivery_time' => '5-7 Days',
                'description' => 'A complete, end-to-end identity solution built to establish an authority brand.',
                'details' => [
                    '5 Premium Custom Concepts (backed by industry research)',
                    'Unlimited Revisions with top-priority turnaround',
                    'Full Master Source Files formatted for all digital and print media',
                    'Comprehensive Brand Guidelines (PDF): Logo usage rules, clear spaces, color systems, and font hierarchy',
                    'Stationery Design Pack: Business card, letterhead, and envelope designs',
                    'Social Media Kit: Profile pictures, cover banners, and 3 post templates',
                ],
            ],

            // Service 3
            [
                'service_id' => 3,
                'type' => 'Basic Plan',
                'price' => 30,
                'currency' => 'USD',
                'delivery_time' => '3-4 Days',
                'description' => 'Perfect for maintaining a clean and active social media presence.',
                'details' => [
                    '12 Custom Designed Posts (Static graphics)',
                    'Platforms: Up to 2 (e.g., Facebook & Instagram)',
                    'High-Resolution Deliverables: PNG & JPG formats',
                    'Basic Caption Writing & Hashtags Included',
                    'Fast Delivery: Ready within 3-4 business days',
                ],
            ],
            [
                'service_id' => 3,
                'type' => 'Pro Plan',
                'price' => 59,
                'currency' => 'USD',
                'delivery_time' => '4-5 Days',
                'description' => 'Ideal for growing brands that want high engagement and strong visual identity.',
                'details' => [
                    '20 Custom Designed Posts (Includes 2 Animated/Short Video Reels)',
                    'Platforms: Up to 3 (e.g., Instagram, Facebook, TikTok)',
                    'All Source Files Included: Editable PSD, AI, or INDD templates',
                    'Engaging Captions & Targeted Hashtag Strategy',
                    '3D Content Mockups for brand presentation',
                    'Priority Support & 2 Rounds of Revisions',
                ],
            ],
            [
                'service_id' => 3,
                'type' => 'Premium Plan',
                'price' => 89,
                'currency' => 'USD',
                'delivery_time' => '5-7 Days',
                'description' => 'Complete visual package for brands looking for complete multi-platform dominance.',
                'details' => [
                    '30 Custom Designed Posts (Includes 5 Animated/Reel Templates)',
                    'Platforms: Up to 4 (Instagram, Facebook, TikTok, LinkedIn)',
                    'Full Brand Guidelines Alignment: Custom color palette & font hierarchy',
                    'Complete Source & Vector Files included',
                    'Story Templates & Highlight Covers (Bonus Pack)',
                    'Unlimited Revisions & Top-Priority Turnaround',
                ],
            ],

            // Service 4
            [
                'service_id' => 4,
                'type' => 'Single Product High-Converting Store',
                'price' => 499,
                'currency' => 'USD',
                'delivery_time' => '3-5 Days',
                'description' => 'Optimized Shopify store built around 1 winning product for high conversion rates.',
                'details' => [
                    'Custom Single-Product Landing Page',
                    'Suppliers Integration & Fast Shipping Setup',
                    'High-Converting Sales Funnel & Trust Badges',
                    'Payment Gateway & Checkout Testing',
                ],
            ],
            [
                'service_id' => 4,
                'type' => 'Full Niche Dropshipping Store',
                'price' => 799,
                'currency' => 'USD',
                'delivery_time' => '5-7 Days',
                'description' => 'Complete Shopify store pre-loaded with top-selling niche products.',
                'details' => [
                    'Niche Market Research & 15+ Winning Products',
                    'Supplier Auto-Sync Setup (CJ Dropshipping / AutoDS)',
                    'Premium Shopify Theme Customization',
                    'Multi-Currency & Language Configuration',
                ],
            ],
            [
                'service_id' => 4,
                'type' => 'Turnkey Brand Store + Ads Package',
                'price' => 1299,
                'currency' => 'USD',
                'delivery_time' => '7-10 Days',
                'description' => 'Ready-to-launch store complete with brand assets and ad creatives.',
                'details' => [
                    'Turnkey Customized Shopify Brand Store',
                    '20+ Vetted Winning Products & Descriptions',
                    '5 Custom Meta Ad Creatives (Video/Image)',
                    'Post-Launch Support & Marketing Guidance',
                ],
            ],
        ];

        foreach ($pricing as $price) {
            Pricing::create($price);
        }
    }
}