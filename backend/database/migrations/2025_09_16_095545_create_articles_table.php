<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('articles', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('title');
            $table->text('content')->nullable();
            $table->foreignUuid('author_id')->constrained('authors')->onDelete('cascade')->nullable()->default(null);
            $table->foreignUuid('source_id')->constrained('sources')->onDelete('cascade')->nullable()->default(null);
            $table->foreignUuid('category_id')->constrained('categories')->onDelete('cascade')->nullable()->default(null);
            $table->text('image')->nullable();
            $table->text('url');
            $table->date('published_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};
