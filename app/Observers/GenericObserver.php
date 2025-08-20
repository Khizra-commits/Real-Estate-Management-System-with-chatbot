<?php

namespace App\Observers;

use App\Service\LogService;
use Illuminate\Database\Eloquent\Model;

class GenericObserver
{
     public function created(Model $model)
    {
        LogService::log('created', $model);
    }

    public function updated(Model $model)
    {
        $changes = $model->getChanges();
        LogService::log('updated', $model, $changes);
    }

    public function deleted(Model $model)
    {
        LogService::log('deleted', $model);
    }
}
