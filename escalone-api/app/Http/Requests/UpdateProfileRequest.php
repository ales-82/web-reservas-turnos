<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProfileRequest extends FormRequest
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
            'nombre_usuario'=> 'sometimes|required|string|max:60',
            'apellido'      => 'nullable|string|max:60',
            'telefono'      => 'nullable|string|max:20',
            'imagen_perfil' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ];
    }
}
