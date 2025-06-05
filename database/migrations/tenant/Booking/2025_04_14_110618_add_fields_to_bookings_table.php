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
        Schema::table('bookings', function (Blueprint $table) {
            $table->decimal('discount', 12, 2)->nullable()->after('total_price');
            $table->decimal('agreed_amount', 12, 2)->nullable()->after('discount');
            $table->decimal('dealer_commission', 12, 2)->nullable()->after('remarks');
            $table->decimal('sales_person_commission', 12, 2)->nullable()->after('dealer_commission');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->dropColumn('discount');
            $table->dropColumn('agreed_amount');
            $table->dropColumn('dealer_commission');
            $table->dropColumn('sales_person_commission');
        });
    }
};
