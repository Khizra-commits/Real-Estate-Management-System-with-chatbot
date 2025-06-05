<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'name' => $this->name,
            'email' => $this->email,
            // 'owner' => $this->owner,
            'photo' => $this->photo ? url()->route('image', ['path' => $this->photo, 'w' => 60, 'h' => 60, 'fit' => 'crop']) : null,
            // 'deleted_at' => $this->deleted_at,
            // 'account' => $this->whenLoaded('account'),
            'user_details' => $this->whenLoaded('details', function() {
                $details = $this->details;
                if ($details && $details->date_of_birth) {
                    $details->date_of_birth = $details->date_of_birth->format('Y-m-d');
                }
                return $details;
            }),
        ];
    }
}
