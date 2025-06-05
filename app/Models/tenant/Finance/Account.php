<?php

namespace App\Models\Tenant\Finance;

use App\Models\AccountOpeningBalance;
use App\Models\Tenant\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Account extends Model
{
    use HasFactory;

    protected $fillable = ['nature', 'type', 'code', 'name', 'opening_balance'];
    protected $casts = [
        'opening_balance' => 'decimal:2',
    ];
    protected $attributes = [
        'opening_balance' => 0,
    ];
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function openingBalance()
    {
        return $this->hasOne(AccountOpeningBalance::class);
    }
    public function bank(): BelongsTo
    {
        return $this->belongsTo(Bank::class);
    }

    /**
     * Generate the next code for a given nature.
     *
     * @param string $nature
     * @return string
     */
    public static function generateCode(string $nature): string
    {
        $natureCode = explode(' - ', $nature)[0];
        $lastAccount = self::where('nature', $nature)
            ->where('code', 'like', $natureCode . '-%')
            ->orderBy('code', 'desc')
            ->first();

        $nextSequence = 1;
        if ($lastAccount) {
            $lastCodeParts = explode('-', $lastAccount->code);
            $lastSequence = (int) end($lastCodeParts); // Get last part, e.g., 02 → 2
            $nextSequence = $lastSequence + 1;
        }
        return $natureCode . '-' . str_pad($nextSequence, 2, '0', STR_PAD_LEFT);
    }

}
