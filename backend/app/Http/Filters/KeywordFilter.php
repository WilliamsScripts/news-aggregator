<?php

namespace App\Http\Filters;

use App\Interfaces\ArticleFilterInterface;
use Illuminate\Database\Eloquent\Builder;

class KeywordFilter implements ArticleFilterInterface
{
    public function apply(Builder $query, mixed $value): Builder
    {
        return $query->where(function ($q) use ($value) {
            $q
                ->where('title', 'like', '%' . $value . '%')
                ->orWhere('content', 'like', '%' . $value . '%');
        });
    }
}
