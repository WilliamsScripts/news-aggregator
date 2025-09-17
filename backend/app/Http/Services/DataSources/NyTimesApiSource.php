<?php

namespace App\Http\Services\DataSources;

use App\Interfaces\DataSourceInterface;
use Illuminate\Support\Facades\Http;

class NyTimesApiSource implements DataSourceInterface
{
    public function fetchArticles(): array
    {
        $response = Http::get(env('NY_TIMES_API'));
        $data = $response->json();
        return $data['response']['docs'] ?? [];
    }

    public function parseArticles(array $rawData): array
    {
        $articles = [];

        foreach ($rawData as $article) {
            $articles[] = [
                'title' => $article['headline']['main'],
                'content' => $article['snippet'],
                'author_name' => $article['byline']['original'] ?? 'Unknown Author',
                'source_name' => $article['source'] ?? 'Unknown Source',
                'category_name' => 'General',
                'image' => $article['multimedia']['default']['url'] ?? null,
                'url' => $article['web_url'],
                'published_at' => \Carbon\Carbon::parse($article['pub_date'])->format('Y-m-d H:i:s'),
            ];
        }

        return $articles;
    }
}
