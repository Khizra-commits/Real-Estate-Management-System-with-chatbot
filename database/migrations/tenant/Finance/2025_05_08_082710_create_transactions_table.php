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
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->string('status')->default('pending'); // e.g., pending, approved, rejected
            $table->string('old_voucher')->nullable(); // Online voucher reference
            $table->string('voucher_no')->nullable(); // Voucher number
            $table->string('voucher_type')->nullable(); // e.g., receipt, payment
            $table->string('compound_type')->nullable(); // e.g., general
            $table->decimal('total_amount', 15, 2)->default(0.00); // Total transaction amount
            $table->date('clearance_date')->nullable(); // Date of clearance
            $table->string('voucher_photo')->nullable(); // Path to voucher photo
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
