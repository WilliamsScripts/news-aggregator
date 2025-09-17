<?php

namespace App\Http\Services\DataSources;

use App\Interfaces\DataSourceInterface;
use App\Models\Article;
use App\Models\Author;
use App\Models\Category;
use App\Models\Source;
use Illuminate\Support\Facades\Http;

class NewsDataApiSource implements DataSourceInterface
{
    public function fetchArticles(): array
    {
        $response = Http::get(env('NEWS_DATA_API'));
        $data = $response->json();
        return $data['results'] ?? [];
    }

    public function parseArticles(array $rawData): array
    {
        $articles = [];

        foreach ($rawData as $article) {
            $articles[] = [
                'title' => $article['title'],
                'content' => $article['description'],
                'author_name' => $article['creator'][0] ?? 'Unknown Author',
                'source_name' => $article['source_name'] ?? 'Unknown Source',
                'category_name' => $article['category'][0] ?? 'Unknown Category',
                'image' => $article['image_url'],
                'url' => $article['link'],
                'published_at' => \Carbon\Carbon::parse($article['pubDate'])->format('Y-m-d H:i:s'),
            ];
        }

        return $articles;
    }
}
