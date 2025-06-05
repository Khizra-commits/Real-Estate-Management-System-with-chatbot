<?php

namespace App\Models\Tenant\Finance;

use App\Models\Tenant\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Bank extends Model
{
    use HasFactory;
    protected $fillable = ['title', 'account_no', 'branch_code', 'swift_code', 'bank_name', 'location'];
}
