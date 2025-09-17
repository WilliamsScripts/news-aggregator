<?php

namespace App\Http\Services;

use App\Interfaces\DataSourceInterface;
use App\Models\Article;
use App\Models\Author;
use App\Models\Category;
use App\Models\Source;

class ArticleProcessor
{
    public function processArticlesFromSource(DataSourceInterface $dataSource): int
    {
        $rawArticles = $dataSource->fetchArticles();
        $parsedArticles = $dataSource->parseArticles($rawArticles);

        $processedCount = 0;

        foreach ($parsedArticles as $articleData) {
            $this->createArticle($articleData);
            $processedCount++;
        }

        return $processedCount;
    }

    private function createArticle(array $articleData): Article
    {
        $author = Author::firstOrCreate([
            'name' => $articleData['author_name'],
        ]);

        $source = Source::firstOrCreate([
            'name' => $articleData['source_name'],
        ]);

        $category = Category::firstOrCreate([
            'name' => $articleData['category_name'],
        ]);

        return Article::create([
            'title' => $articleData['title'],
            'content' => $articleData['content'],
            'author_id' => $author->id,
            'source_id' => $source->id,
            'category_id' => $category->id,
            'image' => $articleData['image'],
            'url' => $articleData['url'],
            'published_at' => $articleData['published_at'],
        ]);
    }
}
