<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('plot_features', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->decimal('price_increase_percentage', 5, 2); // e.g., 10.50%
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('plot_features');
    }
};
