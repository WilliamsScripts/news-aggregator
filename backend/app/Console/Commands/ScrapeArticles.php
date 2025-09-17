<?php

namespace App\Console\Commands;

use App\Http\Services\DataSources\NewsApiSource;
use App\Http\Services\DataSources\NewsDataApiSource;
use App\Http\Services\DataSources\NyTimesApiSource;
use App\Http\Services\ArticleProcessor;
use Illuminate\Console\Command;

class ScrapeArticles extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'scrape:articles';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Scrape articles from the news API';

    public function __construct(
        private ArticleProcessor $articleProcessor
    ) {
        parent::__construct();
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $dataSources = [
            new NewsDataApiSource(),
            new NewsApiSource(),
            new NyTimesApiSource(),
        ];

        $totalProcessed = 0;

        foreach ($dataSources as $dataSource) {
            $this->info('Processing articles from ' . get_class($dataSource));

            try {
                $processedCount = $this->articleProcessor->processArticlesFromSource($dataSource);
                $totalProcessed += $processedCount;
                $this->info("Processed {$processedCount} articles");
            } catch (\Exception $e) {
                $this->error('Error processing articles: ' . $e->getMessage());
            }
        }

        $this->info("Total articles processed: {$totalProcessed}");
    }
}
