<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'image',
        'tags',
        'company',
        'location',
        'website',
        'description',
        'user_id',
    ];

    protected $appends = [
        'image_url',
    ];


    public function scopeFilter(Builder $query, array $filters)
    {
        if ($filters['tag'] ?? false) {
            $query->where(
                'tags',
                'like',
                '%' . request('tag') . '%'
            );
        }

        if ($filters['search'] ?? false) {
            $query->where(function ($query) {
                $query->where(
                    'title',
                    'like',
                    '%' . request('search') . '%'
                )
                ->orWhere(
                    'description',
                    'like',
                    '%' . request('search') . '%'
                )
                ->orWhere(
                    'tags',
                    'like',
                    '%' . request('search') . '%'
                );
            });
        }
    }

    // Product belongs to a User
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function getImageUrlAttribute(): ?string
   {
    if (!$this->image) {
        return null;
    }

    return rtrim(config('services.supabase.url'), '/')
        . '/storage/v1/object/public/'
        . config('filesystems.disks.s3.bucket')
        . '/'
        . ltrim($this->image, '/');
        }

}

