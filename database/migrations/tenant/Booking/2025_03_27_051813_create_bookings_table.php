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
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('registry');
            $table->date('booking_date');
            $table->enum('status', ['pending', 'confirmed', 'cancelled', 'transferred'])->default('pending');
            $table->decimal('total_price', 10, 2);
            $table->text('remarks')->nullable();
            $table->enum('payment_type', ['full_payment', 'installments'])->default('full_payment');

            // Foreign Keys
            $table->foreignId('plot_id')->constrained('plots')->onDelete('cascade');
            $table->foreignId('customer_id')->constrained('users')->onDelete('cascade');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
