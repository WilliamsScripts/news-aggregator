<?php

namespace App\Http\Filters;

use App\Interfaces\ArticleFilterInterface;
use Illuminate\Database\Eloquent\Builder;

class DateFilter implements ArticleFilterInterface
{
    public function apply(Builder $query, mixed $value): Builder
    {
        return $query->whereDate('published_at', \Carbon\Carbon::parse($value)->format('Y-m-d'));
    }
}
