<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pricing extends Model
{
    use HasFactory;
    protected $fillable = [
        'service_id',
        'type',
        'price',
        'currency',
        'deliveryTime',
        'description',
        'details',
        // 'isPopular',
    ];

    protected $casts = [
        'details' => 'array',
        // 'isPopular' => 'boolean',
    ];

    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    public function orders()
    {
        return $this->hasMany(Order::class);
    }
}
