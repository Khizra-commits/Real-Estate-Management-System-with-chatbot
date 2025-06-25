<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePlotRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $rules = [
            'size' => 'nullable|numeric',
            'marla_quantity' => 'required_if:unit,marla|nullable|numeric',
            'dimension' => 'required|string',
            'streetNo' => 'required|string|max:255',
            'plotNo' => 'required|string|max:255|unique:plots,plot_number',
            'RegNo' => 'required|string|max:255|unique:plots,reg_number',
            'price' => 'required|numeric',
            'project' => 'required|exists:projects,id',
            'type' => 'required|exists:blocks,id',
            'category' => 'required|exists:plot_categories,id',
            'unit' => 'required|string|in:sq ft,sq yrd,marla',
        ];

        if ($this->unit === 'marla') {
            $rules['marla_quantity'] = 'required|numeric|min:0.1';
        } else {
            $rules['size'] = 'required|numeric|min:1';
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'size.required' => 'The size is required when unit is sq ft or sq yrd.',
            'marla_quantity.required' => 'The marla quantity is required when unit is marla.',
        ];
    }
}

