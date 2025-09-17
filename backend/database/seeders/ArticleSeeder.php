<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Author;
use App\Models\Category;
use App\Models\Source;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Http;

class ArticleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $newsApiUrls = [
            env('NEWS_DATA_API'),
            env('NEWS_API'),
            env('NY_TIMES_API')
        ];

        // NEWS DATA API SEEDER
        $response = Http::get($newsApiUrls[0]);
        $data = $response->json();
        $newsDataArticles = $data['results'];

        foreach ($newsDataArticles as $article) {
            // create author

            $author = Author::firstOrCreate([
                'name' => isset($article['creator'][0]) ? $article['creator'][0] : 'Unknown Author',
            ]);
            // create source
            $source = Source::firstOrCreate([
                'name' => isset($article['source_name']) ? $article['source_name'] : 'Unknown Source',
            ]);
            // create category
            $category = Category::firstOrCreate([
                'name' => isset($article['category'][0]) ? $article['category'][0] : 'Unknown Category',
            ]);

            Article::create([
                'title' => $article['title'],
                'content' => $article['description'],
                'author_id' => $author->id,
                'source_id' => $source->id,
                'category_id' => $category->id,
                'image' => $article['image_url'],
                'url' => $article['link'],
                'published_at' => \Carbon\Carbon::parse($article['pubDate'])->format('Y-m-d H:i:s'),
            ]);
        }

        // NEWS API SEEDER
        $response = Http::get($newsApiUrls[1]);
        $data = $response->json();
        $newsApiArticles = $data['articles'];

        foreach ($newsApiArticles as $article) {
            // create author
            $author = Author::firstOrCreate([
                'name' => isset($article['author']) ? $article['author'] : 'Unknown Author',
            ]);
            // create source
            $source = Source::firstOrCreate([
                'name' => isset($article['source']['name']) ? $article['source']['name'] : 'Unknown Source',
            ]);

            // create category
            $category = Category::firstOrCreate([
                'name' => 'General',
            ]);

            Article::create([
                'title' => $article['title'],
                'content' => $article['description'],
                'author_id' => $author->id,
                'source_id' => $source->id,
                'category_id' => $category->id,
                'image' => $article['urlToImage'],
                'url' => $article['url'],
                'published_at' => \Carbon\Carbon::parse($article['publishedAt'])->format('Y-m-d H:i:s'),
            ]);
        }

        // NY TIMES API SEEDER
        $response = Http::get($newsApiUrls[2]);
        $data = $response->json();
        $nyTimesArticles = $data['response']['docs'];

        foreach ($nyTimesArticles as $article) {
            // create author
            $author = Author::firstOrCreate([
                'name' => isset($article['byline']['original']) ? $article['byline']['original'] : 'Unknown Author',
            ]);
            // create source
            $source = Source::firstOrCreate([
                'name' => isset($article['source']) ? $article['source'] : 'Unknown Source',
            ]);

            // create category
            $category = Category::firstOrCreate([
                'name' => 'General',
            ]);

            Article::create([
                'title' => $article['headline']['main'],
                'content' => $article['snippet'],
                'author_id' => $author->id,
                'source_id' => $source->id,
                'category_id' => $category->id,
                'image' => $article['multimedia']['default']['url'],
                'url' => $article['web_url'],
                'published_at' => \Carbon\Carbon::parse($article['pub_date'])->format('Y-m-d H:i:s'),
            ]);
        }
    }
}
