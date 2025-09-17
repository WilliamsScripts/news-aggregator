<?php

namespace App\Http\Services;

use App\Interfaces\ArticleRepositoryInterface;
use Illuminate\Http\Request;

class ArticleService
{
    public function __construct(
        private ArticleRepositoryInterface $articleRepository
    ) {}

    public function getArticles(Request $request)
    {
        return $this->articleRepository->getFilteredArticles($request);
    }
}
