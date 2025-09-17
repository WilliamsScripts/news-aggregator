<?php

namespace App\Repositories;

use App\Http\Filters\CategoryFilter;
use App\Http\Filters\DateFilter;
use App\Http\Filters\KeywordFilter;
use App\Http\Filters\SourceFilter;
use App\Http\Filters\UserPreferencesFilter;
use App\Http\Services\FilterManager;
use App\Interfaces\ArticleRepositoryInterface;
use App\Models\Article;
use App\Models\UserSettings;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

class ArticleRepository implements ArticleRepositoryInterface
{
    public function __construct(
        private Article $article,
        private FilterManager $filterManager
    ) {
        $this->registerFilters();
    }

    public function getBaseQuery(): Builder
    {
        return $this->article->with(['author', 'category', 'source']);
    }

    public function getFilteredArticles(Request $request): \Illuminate\Contracts\Pagination\LengthAwarePaginator
    {
        $query = $this->getBaseQuery();

        // Apply user preferences if user is authenticated
        $user = $request->user('sanctum');
        if ($user) {
            $userPreferences = UserSettings::where('user_id', $user->id)->first();
            $query = $this->filterManager->applyFilters($query, ['user_preferences' => $userPreferences]);
        }

        // Apply other filters
        $filterData = $request->only(['keyword', 'date', 'category', 'source']);
        $query = $this->filterManager->applyFilters($query, $filterData);

        return $query->paginate(10);
    }

    private function registerFilters(): void
    {
        $this
            ->filterManager
            ->addFilter('keyword', new KeywordFilter())
            ->addFilter('date', new DateFilter())
            ->addFilter('category', new CategoryFilter())
            ->addFilter('source', new SourceFilter())
            ->addFilter('user_preferences', new UserPreferencesFilter());
    }
}
