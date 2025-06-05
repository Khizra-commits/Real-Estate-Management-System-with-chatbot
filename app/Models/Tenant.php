<?php

namespace App\Models;

use App\Models\Module;
use App\Models\TenantModule;
use Illuminate\Support\Facades\Hash;
use Stancl\Tenancy\Contracts\TenantWithDatabase;
use Stancl\Tenancy\Database\Concerns\HasDomains;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Stancl\Tenancy\Database\Concerns\HasDatabase;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Stancl\Tenancy\Database\Models\Tenant as BaseTenant;

use Illuminate\Contracts\Auth\Authenticatable as AuthenticatableContract;
use Illuminate\Auth\Authenticatable;



class Tenant extends BaseTenant implements TenantWithDatabase, AuthenticatableContract
{
    use HasDatabase, HasDomains, HasFactory, Authenticatable;

    protected $guard = 'tenant'; 

    public static function getCustomColumns(): array
    {
        return [
            'id',
            'name',
            'email',
            'password',
            'database',
        ];
    }

    protected $fillable = [
        'id',
        'name',
        'email',
        'password',
        'database',
    ];

    public function setPasswordAttribute($value)
    {
        $this->attributes['password'] = Hash::make($value);
    }

    public function modules()
    {
        return $this->belongsToMany(Module::class, 'tenant_modules')->withTimestamps();
    }
}