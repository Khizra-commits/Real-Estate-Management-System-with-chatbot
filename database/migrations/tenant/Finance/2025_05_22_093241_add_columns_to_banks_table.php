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
        Schema::table('banks', function (Blueprint $table) {
            $table->string('title')->default('')->before('created_at');
            $table->string('account_no')->default('')->after('title');
            $table->string('branch_code')->default('')->after('account_no');
            $table->string('swift_code')->nullable()->after('branch_code');
            $table->renameColumn('name', 'bank_name');
            $table->string('location')->default('')->after('swift_code');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('banks', function (Blueprint $table) {
            $table->dropColumn(['title', 'account_no', 'branch_code', 'swift_code', 'location']);
            $table->renameColumn('bank_name', 'name');
        });
    }
};
