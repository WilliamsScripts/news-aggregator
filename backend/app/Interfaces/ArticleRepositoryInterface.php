<?php

namespace App\Interfaces;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

interface ArticleRepositoryInterface
{
    public function getBaseQuery(): Builder;
    public function getFilteredArticles(Request $request): \Illuminate\Contracts\Pagination\LengthAwarePaginator;
}
