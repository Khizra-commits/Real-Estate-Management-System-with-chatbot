<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('plots', function (Blueprint $table) {
            $table->double('size', 15, 2)->default(0)->after('id'); 
            $table->string('dimension')->nullable()->after('size');
            $table->double('price', 15, 2)->default(0)->after('dimension');
            $table->double('total_price', 15, 2)->default(0)->after('price');
            $table->string('unit')->default('sq ft')->after('total_price');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('plots', function (Blueprint $table) {
            $table->dropColumn(['size', 'dimension', 'price', 'total_price', 'unit']);
        });
    }
};
