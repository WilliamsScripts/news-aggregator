<?php

namespace App\Http\Services;

use App\Interfaces\ArticleFilterInterface;
use Illuminate\Database\Eloquent\Builder;

class FilterManager
{
    private array $filters = [];

    public function addFilter(string $key, ArticleFilterInterface $filter): self
    {
        $this->filters[$key] = $filter;
        return $this;
    }

    public function applyFilters(Builder $query, array $filterData): Builder
    {
        foreach ($filterData as $key => $value) {
            if (isset($this->filters[$key]) && !empty($value)) {
                $query = $this->filters[$key]->apply($query, $value);
            }
        }

        return $query;
    }
}
