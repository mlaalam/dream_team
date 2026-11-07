<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'role',
        'avatar',
        'rating',
        'review_date',
        'comment',
    ];

    protected $casts = [
        'rating' => 'integer',
        'review_date' => 'date',
    ];
}
