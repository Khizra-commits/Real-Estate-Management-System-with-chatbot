<?php

namespace App\Helpers;

use App\Mail\TenantLoginMail;
use Illuminate\Support\Facades\Mail;

class GeneralHelper
{
    public $email;
    public $defult_email;
    public $password;
    public $link;

    public function __construct($email, $password, $link)
    {
        $this->email = $email;
        $this->default_email = $default_email;
        $this->password = $password;
        $this->link = $link;
    }

    public function sendEmail()
    {
        try {
            Mail::to($email)->send(new TenantLoginMail($this->default_email, $this->password, $this->link));
            return true;
        } catch (Exception $e) {
            return redirect()->back()
            ->withErrors(['error' => $e->getMessage()]); 
        }
    }
}
