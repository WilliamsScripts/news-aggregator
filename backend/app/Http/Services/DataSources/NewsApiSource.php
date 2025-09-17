<?php

namespace App\Http\Services\DataSources;

use App\Interfaces\DataSourceInterface;
use Illuminate\Support\Facades\Http;

class NewsApiSource implements DataSourceInterface
{
    public function fetchArticles(): array
    {
        $response = Http::get(env('NEWS_API'));
        $data = $response->json();
        return $data['articles'] ?? [];
    }

    public function parseArticles(array $rawData): array
    {
        $articles = [];

        foreach ($rawData as $article) {
            $articles[] = [
                'title' => $article['title'],
                'content' => $article['description'],
                'author_name' => $article['author'] ?? 'Unknown Author',
                'source_name' => $article['source']['name'] ?? 'Unknown Source',
                'category_name' => 'General',
                'image' => $article['urlToImage'],
                'url' => $article['url'],
                'published_at' => \Carbon\Carbon::parse($article['publishedAt'])->format('Y-m-d H:i:s'),
            ];
        }

        return $articles;
    }
}
