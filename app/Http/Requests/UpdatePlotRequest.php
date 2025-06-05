<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePlotRequest extends FormRequest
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
        $id = $this->route('id');

        return [
            'project_id' => 'sometimes|required|exists:projects,id',
            'block_id' => 'sometimes|required|exists:blocks,id',
            'plot_category_id' => 'sometimes|required|exists:plot_categories,id',
            'size' => 'sometimes|required|numeric',
            'dimension' => 'sometimes|required|string',
            'street_number' => 'sometimes|required|string',
            'plot_number' => 'sometimes|required|string|unique:plots,plot_number,' . $id,
            'reg_number' => 'sometimes|required|string|unique:plots,reg_number,' . $id,
            'price' => 'sometimes|required|numeric',
            'unit' => 'sometimes|required|string|in:sq ft,sq yrd',
        ];
    }
}
