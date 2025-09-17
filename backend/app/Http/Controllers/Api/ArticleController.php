<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Services\ArticleService;
use App\Models\Author;
use App\Models\Category;
use App\Models\Source;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    public function __construct(
        private ArticleService $articleService
    ) {}

    public function index(Request $request)
    {
        return $this->articleService->getArticles($request);
    }

    public function sources()
    {
        $sources = Source::all();
        return response()->json($sources);
    }

    public function categories()
    {
        $categories = Category::all();
        return response()->json($categories);
    }

    public function authors()
    {
        $authors = Author::all();
        return response()->json($authors);
    }
}
