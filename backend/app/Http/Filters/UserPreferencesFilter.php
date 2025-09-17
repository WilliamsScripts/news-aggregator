<?php

namespace App\Http\Filters;

use App\Interfaces\ArticleFilterInterface;
use App\Models\UserSettings;
use Illuminate\Database\Eloquent\Builder;

class UserPreferencesFilter implements ArticleFilterInterface
{
    public function apply(Builder $query, mixed $userPreferences): Builder
    {
        if (!$userPreferences) {
            return $query;
        }

        return $query->where(function ($q) use ($userPreferences) {
            if (!empty($userPreferences->categories)) {
                $q->whereIn('category_id', $userPreferences->categories);
            }
            if (!empty($userPreferences->sources)) {
                $q->whereIn('source_id', $userPreferences->sources);
            }
            if (!empty($userPreferences->authors)) {
                $q->whereIn('author_id', $userPreferences->authors);
            }
        });
    }
}
