<?php

namespace Database\Seeders\tenant;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BanksSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('banks')->truncate();
        $banks = [
            ['name' => 'Al Baraka Bank (Pakistan) Limited'],
            ['name' => 'Allied Bank Limited'],
            ['name' => 'Askari Bank Limited'],
            ['name' => 'Bank Alfalah Limited'],
            ['name' => 'Bank Al-Habib Limited'],
            ['name' => 'BankIslami Pakistan Limited'],
            ['name' => 'Citi Bank'],
            ['name' => 'Deutsche Bank A.G'],
            ['name' => 'The Bank of Tokyo-Mitsubishi UFJ'],
            ['name' => 'Dubai Islamic Bank Pakistan Limited'],
            ['name' => 'Faysal Bank Limited'],
            ['name' => 'First Women Bank Limited'],
            ['name' => 'Habib Bank Limited'],
            ['name' => 'Standard Chartered Bank (Pakistan) Limited'],
            ['name' => 'Habib Metropolitan Bank Limited'],
            ['name' => 'Industrial and Commercial Bank of China'],
            ['name' => 'Industrial Development Bank of Pakistan'],
            ['name' => 'JS Bank Limited'],
            ['name' => 'MCB Bank Limited'],
            ['name' => 'MCB Islamic Bank Limited'],
            ['name' => 'Meezan Bank Limited'],
            ['name' => 'National Bank of Pakistan'],
            ['name' => 'NIB Bank'],
            ['name' => 'S.M.E. Bank Limited'],
            ['name' => 'Samba Bank Limited'],
            ['name' => 'Silk Bank Limited'],
            ['name' => 'Sindh Bank Limited'],
            ['name' => 'Soneri Bank Limited'],
            ['name' => 'Summit Bank Limited'],
            ['name' => 'The Bank of Khyber'],
            ['name' => 'The Bank of Punjab'],
            ['name' => 'The Punjab Provincial Cooperative Bank Limited'],
            ['name' => 'United Bank Limited'],
            ['name' => 'Zarai Taraqiati Bank Limited'],
        ];

        DB::table('customer_banks')->insert($banks);
    }
}
