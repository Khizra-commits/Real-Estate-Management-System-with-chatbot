<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PaymentPlanRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'booking_id' => 'required|unique:payment_plans,booking_id',
            'down_payment' => 'required|numeric|min:0',
            'installments' => 'required|integer|min:1',
            'installment_amount' => 'required|numeric|min:0',
            'payment_frequency' => 'required|in:monthly,quarterly,semi-annual,annual',
            'due_date' => 'required|date',
        ];
    }
}
