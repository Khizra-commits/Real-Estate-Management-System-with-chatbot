<?php

return [

    'migrations' => [
        'table' => 'migrations',
        'update_date_on_publish' => false, // disable to preserve original behavior for existing applications
    ],

    'connections' => [
        'pgsql' => [
            'driver' => 'pgsql',
            'host' => env('DB_HOST', '127.0.0.1'),
            'database' => env('DB_DATABASE', 'estatech_landlord_db'), // Default: Landlord database
            'username' => env('DB_USERNAME', 'postgres'),
            'password' => env('DB_PASSWORD', 'yourpassword'),
        ],

        'tenant' => [
            'driver' => 'pgsql',
            'host' => env('DB_HOST', '127.0.0.1'),
            'database' => '', // Will be set dynamically
            'username' => env('DB_USERNAME', 'postgres'),
            'password' => env('DB_PASSWORD', 'yourpassword'),
        ],
    ],

    // 'connections' => [
    //     'pgsql' => [
    //         'driver' => 'pgsql',
    //         'host' => env('DB_HOST', '127.0.0.1'),
    //         'port' => env('DB_PORT', '5432'),
    //         'database' => env('DB_DATABASE', 'forge'),
    //         'username' => env('DB_USERNAME', 'forge'),
    //         'password' => env('DB_PASSWORD', ''),
    //         'charset' => 'utf8',
    //         'prefix' => '',
    //         'schema' => 'public',
    //         'sslmode' => 'prefer',
    //     ],

    // ],

];
