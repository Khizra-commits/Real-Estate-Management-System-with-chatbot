<?php

namespace App\Http\Requests;

use App\Traits\LockedDemoUser;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserUpdateRequest extends FormRequest
{
    use LockedDemoUser;

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array
     */
    public function rules()
    {
        return [
            'name' => ['required', 'max:50'],
            'email' => ['required', 'max:50', 'email',
                Rule::unique('users')->ignore($this->route('user')->id),
            ],
            'password' => ['nullable', 'min:8', 'confirmed'],
            'photo' => ['nullable', 'image'],

            'cnic_no' => ['required', 'string', 'max:15',
                Rule::unique('user_details', 'cnic_no')->ignore($this->route('user')->id, 'user_id'),
             ],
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
            'designation_id' => ['nullable', 'exists:designations,id'],
            'department_id' => ['nullable', 'exists:departments,id'],
            'blood_group' => ['nullable', 'string', 'max:10'],
            'joining_date' => ['nullable', 'date'],
            'salary_mode' => ['nullable', 'in:monthly,weekly,daily'],
            'cv' => ['nullable', 'file', 'mimes:pdf,doc,docx'],
            'experience_certificate' => ['nullable', 'file', 'mimes:pdf,doc,docx'],
            'degree_certificate' => ['nullable', 'file', 'mimes:pdf,doc,docx'],
        ];
    }
}
