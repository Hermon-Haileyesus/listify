<?php

namespace Database\Factories;

use App\Models\Model;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;

/**
 * @extends Factory<Model>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
           'title' => fake()->sentence(3),
           'image' => null,
            'tags' => fake()->words(3, true),
            'company' => fake()->company(),
            'location' => fake()->city(),
            'website' => fake()->url(),
            'description' => fake()->paragraphs(3, true),
        ];
    }
}
