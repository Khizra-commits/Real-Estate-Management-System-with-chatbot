<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;


return new class extends Migration
{
    public function up()
    {
        // Drop old constraint if it exists
        DB::statement("ALTER TABLE payment_installments DROP CONSTRAINT IF EXISTS payment_installments_status_check");

        // Add updated constraint
        DB::statement("
            ALTER TABLE payment_installments
            ADD CONSTRAINT payment_installments_status_check
            CHECK (status IN ('pending', 'paid', 'overdue', 'defaulted', 'rejected'))
        ");
    }

    public function down()
    {
        // Rollback to previous constraint if needed
        DB::statement("ALTER TABLE payment_installments DROP CONSTRAINT IF EXISTS payment_installments_status_check");

        DB::statement("
            ALTER TABLE payment_installments
            ADD CONSTRAINT payment_installments_status_check
            CHECK (status IN ('pending', 'paid', 'overdue', 'defaulted'))
        ");
    }
};
