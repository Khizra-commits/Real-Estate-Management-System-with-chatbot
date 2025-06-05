<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class TenantLoginMail extends Mailable
{
    use Queueable, SerializesModels;

    public $default_email;
    public $password;
    public $link;

    /**
     * Create a new message instance.
     */

    public function __construct($default_email, $password, $link)
    {
        // $this->email = $email;
        $this->default_email = $default_email;
        $this->password = $password;
        $this->link = $link;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'EstaTech Login Credential Email',
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.tenant_login', 
            with: [
                // 'email' => $this->email,   
                'defult_email' => $this->default_email,  
                'password' => $this->password, 
                'link' => $this->link,       
            ],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
