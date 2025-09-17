<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class UserSettings extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'user_settings';

    protected $casts = [
        'categories' => 'array',
        'sources' => 'array',
        'authors' => 'array',
    ];

    protected $fillable = [
        'user_id',
        'categories',
        'sources',
        'authors',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
