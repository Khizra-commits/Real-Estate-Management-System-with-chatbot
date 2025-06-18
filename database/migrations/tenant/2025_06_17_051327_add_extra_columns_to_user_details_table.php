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
        Schema::table('user_details', function (Blueprint $table) {
            $table->date('joining_date')->nullable();
            $table->unsignedBigInteger('department_id')->nullable();
            $table->unsignedBigInteger('designation_id')->nullable();
            $table->string('blood_group')->nullable();
            $table->string('salary_mode')->nullable();
            $table->dropColumn('occupation');
            $table->renameColumn('cnic', 'cnic_no');
            $table->string('cv')->nullable()->comment('Path or file name for CV');
            $table->string('cnic')->nullable()->comment('Path or file name for CNIC');
            $table->string('experience_certificate')->nullable()->comment('Path or file name for experience certificate');
            $table->string('degree_certificate')->nullable()->comment('Path or file name for degree certificate');
            // Optional: add foreign key constraints if your departments and designations tables exist
            $table->foreign('department_id')
                  ->references('id')->on('departments')
                  ->onDelete('set null');
            $table->foreign('designation_id')
                  ->references('id')->on('designations')
                  ->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('user_details', function (Blueprint $table) {
            $table->string('occupation')->nullable();
            $table->renameColumn('cnic_no', 'cnic');
            $table->dropForeign(['department_id']);
            $table->dropForeign(['designation_id']);
            $table->dropColumn(['joining_date', 'department_id', 'designation_id', 'blood_group', 'salary_mode']);
            $table->dropColumn(['cv', 'cnic', 'experience_certificate', 'degree_certificate']);
        });
    }
};
