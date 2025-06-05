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
        Schema::create('accounts', function (Blueprint $table) {
            $table->id();
            $table->enum('nature', [
                '001 - Fixed Asset',
                '002 - Current Asset',
                '003 - Capital',
                '004 - Long-Term Liability',
                '005 - Short-Term Liability',
                '006 - Revenue',
                '007 - Expense',
                '008 - Cost of Sales',
            ]);
            $table->enum('type', [
                'bank',
                'cash',
                'general'
            ]);
            $table->string('code')->unique();
            $table->string('name');
            $table->decimal('opening_balance', 15, 2)->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('accounts');
    }
};
