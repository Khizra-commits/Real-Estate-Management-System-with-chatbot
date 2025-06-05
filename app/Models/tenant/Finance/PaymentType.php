<?php

// namespace App\Models\Tenant\Finance;

// use App\Models\Tenant\User;
// use Illuminate\Database\Eloquent\Factories\HasFactory;
// use Illuminate\Database\Eloquent\Model;
// use Illuminate\Database\Eloquent\Relations\BelongsTo;

// class PaymentType extends Model
// {
//     use HasFactory;

//     protected $fillable = [
//         'name',
//         'description',
//         'user_id',
//         'bank_id',
//         'is_default',
//     ];

//     public function user(): BelongsTo
//     {
//         return $this->belongsTo(User::class);
//     }

//     public function bank(): BelongsTo
//     {
//         return $this->belongsTo(Bank::class);
//     }
// }
