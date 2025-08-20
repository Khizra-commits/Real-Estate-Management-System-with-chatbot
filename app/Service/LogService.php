<?php
namespace App\Service;

use App\Models\Tenant\Log;
use Illuminate\Database\Eloquent\Model;

class LogService
{
    public static function log(string $action, Model $model, ?array $changes = null)
    {
        $user = auth()->user();

            Log::create([
            'user_id'     => $user?->id,
            'action'      => $action,
            'entity_type' => class_basename($model),
            'entity_id'   => $model->id,
            'changes'     => $changes ? json_encode($changes) : null,
            'message'     => self::formatMessage($action, $model, $changes),
        ]);
    }

   private static function formatMessage(string $action, Model $model, ?array $changes)
    {
        $entity = class_basename($model);
        $id     = $model->id;

        // Customize entity naming
        $entityDisplay = match ($entity) {
            'Transaction' => 'Voucher',
            'Plot'        => 'Article',
            default       => $entity,
        };

        return match ($action) {
            'created' => "$entityDisplay #$id was created",
            'updated' => "$entityDisplay #$id was updated. Changes: " . json_encode($changes),
            'deleted' => "$entityDisplay #$id was deleted",
            default   => "$entityDisplay #$id $action",
        };
    }

}
