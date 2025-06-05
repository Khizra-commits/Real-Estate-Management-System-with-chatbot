<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class BookingRequest extends FormRequest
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
        $booking = $this->route('booking'); // Available for update

        return [
            'plot_id' => [
                'required',
                'exists:plots,id',
                Rule::unique('bookings', 'plot_id')->ignore(optional($booking)->id),
            ],
            'customer_id' => 'required|exists:users,id',
            'registry' => 'required|string|max:255',
            'total_price' => 'required|min:0',
            'feature_charges' => 'nullable|min:0',
            'discount' => 'nullable|min:0',
            'agreed_amount' => 'required',
            'booking_date' => 'required|date',
            'payment_type' => 'required|in:full_payment,installments',
            'remarks' => 'nullable|string',
            'dealer_commission' => 'nullable|min:0',
            'sales_person_commission' => 'nullable|min:0',
            'selected_features' => 'array',
            'selected_features.*' => 'exists:plot_features,id',
        ];
    }

}
