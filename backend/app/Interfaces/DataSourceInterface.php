<?php

namespace App\Interfaces;

interface DataSourceInterface
{
    public function fetchArticles(): array;
    public function parseArticles(array $rawData): array;
}
