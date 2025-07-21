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
        'cnic',
        'designation_id',
        'department_id',
    ];

    protected $casts = [
        'date_of_birth' => 'date'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function designation()
    {
        return $this->belongsTo(Designation::class);
    }

    public function department()
    {
        return $this->belongsTo(Department::class);
    }
}
