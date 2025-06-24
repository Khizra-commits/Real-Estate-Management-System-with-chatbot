<?php
namespace App\Models\Tenant;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserDetail extends Model
{
    use HasFactory;

    protected $connection = 'tenant';

    protected $fillable = [
        'user_id',
        'cnic_no',
        'father_name',
        'gender',
        'marital_status',
        'contact_no',
        'other_contact_no',
        'date_of_birth',
        'permanent_address',
        'temporary_address',
        'nationality',
        'passport_no',
        'occupation',
        'cnic'
    ];

    protected $casts = [
        'date_of_birth' => 'date'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
