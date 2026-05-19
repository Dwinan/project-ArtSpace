<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Tag;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategoryAndTagSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            'Illustration', 
            'Live2D Rigging', 
            'Animation', 
            'Emotes', 
            'Overlays', 
            'Design',
            'Drawing',
            'Digital Art',
            'Editing',
            'GFX'
        ];
        foreach ($categories as $name) {
            Category::firstOrCreate(['slug' => Str::slug($name)], ['name' => $name]);
        }

        $tags = ['Anime Style', 'Semi-Realism', 'Pixel Art', 'VTuber', 'Fantasy', 'Sci-Fi', 'Cute', 'Dark Fantasy'];
        foreach ($tags as $name) {
            Tag::firstOrCreate(['slug' => Str::slug($name)], ['name' => $name]);
        }
    }
}
