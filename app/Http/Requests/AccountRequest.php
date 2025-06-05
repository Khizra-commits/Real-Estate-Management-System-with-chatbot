<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AccountRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     *
     * @return array<string,
     */
    public function rules(): array
    {
        $account = $this->route('account'); // Available for update

        return [

            'nature' => [
                'required',
                Rule::in([
                    '001 - Fixed Asset',
                    '002 - Current Asset',
                    '003 - Capital',
                    '004 - Long-Term Liability',
                    '005 - Short-Term Liability',
                    '006 - Revenue',
                    '007 - Expense',
                    '008 - Cost of Sales',
                ]),
            ],
            'type' => [
                'required',
                Rule::in([
                    'bank',
                    'cash',
                    'general'
                ]),
            ],
            'bank_id' => [
                'nullable',
                'exists:banks,id',
                function ($attribute, $value, $fail) {
                    if ($this->input('type') === 'bank' && !$value) {
                        $fail('The bank field is required when type is bank.');
                    }
                },
            ],
            'code' => [
                'max:255',
                Rule::unique('accounts', 'code')->ignore(optional($account)->id),
            ],
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('accounts', 'name')->ignore(optional($account)->id),
            ],
            'opening_balance' => [
                'numeric',
                'min:0',
            ],
        ];
    }

}
