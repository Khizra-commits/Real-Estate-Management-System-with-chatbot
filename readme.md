# EstaTech By GISPlus Total Solutions

> This is a the EstaTech application written in Laravel and React with typescript.

## Installation

Clone the repo locally:

```sh
git clone https://jadoonaqibjadoon@bitbucket.org/fizzawaqar/estatech-backend-2025.git
cd estatech-backend-2025
```

Install PHP dependencies:

```sh
composer install
```
if composer in already installed the

```sh
composer Updated
```

Install NPM dependencies:

```sh
npm install
```

Build assets:

```sh
npm run dev
```

Setup configuration:

```sh
cp .env.example .env
```

Generate application key:

```sh
php artisan key:generate
```

Create an Mysql database. You can also use another database (MySQL), simply update your configuration accordingly.

```sh
touch database/database.mysql
```

Run database migrations:

```sh
php artisan migrate
```

Run database seeder:

```sh
php artisan db:seed
```

Run artisan server:

```sh
php artisan serve
```

You're ready to go! EstaTech (http://127.0.0.1:8000/) in your browser, and login with:

- **Username:** estatech@gmail.com
- **Password:** secret

## Credits

- Original work by Aqib & Khizra (contributors)
- Adapted for EstaTech by GISPlus Total Solutions

