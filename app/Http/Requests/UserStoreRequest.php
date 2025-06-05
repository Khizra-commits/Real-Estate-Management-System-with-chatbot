<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserStoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize()
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'name' => ['required', 'max:50'],
            'email' => ['required', 'max:50', 'email', Rule::unique('users')],
            'password' => ['nullable', 'min:8', 'confirmed'],
            // 'owner' => ['required', 'boolean'],
            'photo' => ['nullable', 'image'],

            // User Details fields
            'cnic' => ['nullable', 'string', 'max:15'],
            'father_name' => ['nullable', 'string', 'max:50'],
            'gender' => ['nullable', 'in:male,female'],
            'marital_status' => ['nullable', 'in:single,married,divorced,widowed'],
            'contact_no' => ['nullable', 'string', 'max:20'],
            'other_contact_no' => ['nullable', 'string', 'max:20'],
            'date_of_birth' => ['nullable', 'date'],
            'permanent_address' => ['nullable', 'string', 'max:255'],
            'temporary_address' => ['nullable', 'string', 'max:255'],
            'nationality' => ['nullable', 'string', 'max:50'],
            'passport_no' => ['nullable', 'string', 'max:50'],
            'occupation' => ['nullable', 'string', 'max:100'],
        ];
    }
}
