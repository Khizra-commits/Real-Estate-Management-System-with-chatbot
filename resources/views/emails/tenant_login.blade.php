<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tenant Login Information</title>
</head>
<body>
    <h1>Client Login Information</h1>
    <p>Hello,</p>
    <p>Your login details are as follows:</p>
    <p>Email: {{ $default_email }}</p>
    <p>Password: {{ $password }}</p>
    <p>Click the link below to login:</p>
    <p><a href="{{ $link }}">{{ $link }}</a></p>
</body>
</html>
