<?php

namespace App\Http\Filters;

use App\Interfaces\ArticleFilterInterface;
use Illuminate\Database\Eloquent\Builder;

class SourceFilter implements ArticleFilterInterface
{
    public function apply(Builder $query, mixed $value): Builder
    {
        return $query->whereHas('source', function ($q) use ($value) {
            $q->where('name', $value);
        });
    }
}
