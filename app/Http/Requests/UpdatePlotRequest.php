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
            'project_id'        => 'required|exists:projects,id',
            'block_id'          => 'required|exists:blocks,id',
            'plot_category_id'  => 'required|exists:plot_categories,id',
            'size'              => 'nullable|numeric',
            'marla_quantity'    => 'nullable|numeric',
            'dimension'         => 'required|string',
            'street_number'     => 'required|string',
            'plot_number'       => 'required|string|unique:plots,plot_number,' . $id,
            'reg_number'        => 'required|string|unique:plots,reg_number,' . $id,
            'price'             => 'required|numeric',
            'unit'              => 'required|in:sq ft,sq yrd,marla',
        ];
    }
}
