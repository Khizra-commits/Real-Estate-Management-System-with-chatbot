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
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->string('payment_type')->nullable(); // e.g., installment, adjustment
            $table->decimal('amount', 15, 2)->default(0.00);
            $table->decimal('penalty_amount', 15, 2)->default(0.00);
            $table->string('status')->default('pending'); // e.g., pending, approved, rejected
            $table->string('mode')->nullable(); // e.g., cash, cheque, online
            $table->text('description')->nullable();
            $table->string('drawn_on')->nullable(); // Bank name or source
            $table->string('instrument')->nullable(); // Cheque or instrument number
            $table->date('instrument_date')->nullable();
            $table->boolean('post_dated')->default(false);
            $table->string('deposit_no')->nullable();
            $table->date('deposit_date')->nullable();
            $table->string('voucher_no')->nullable();
            $table->unsignedBigInteger('project_id')->nullable();
            $table->unsignedBigInteger('installment_id')->nullable();
            $table->timestamps();

            // Foreign keys
            $table->foreign('project_id')->references('id')->on('projects')->onDelete('set null');
            $table->foreign('installment_id')->references('id')->on('payment_installments')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
