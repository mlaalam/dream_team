<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'plan',
        'image',
        'currency',
    ];

    public function pricings()
    {
        return $this->hasMany(Pricing::class);
    }
}
