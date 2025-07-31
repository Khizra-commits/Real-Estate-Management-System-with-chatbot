<!DOCTYPE html>
<html>

<head>
  <title>Application Form</title>
  <style>
    @font-face {
      font-family: myFirstFont;
      src: url(sharefonts.net.txt);
    }

    body {
      font-family: myFirstFont;
      font-size: 5pt;
      margin: 0;
      padding: 20px;
    }

    .header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }

    .title {
      text-align: center;
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 30px;
      margin-top: 20px;
    }

    .container {
      margin: 20px;
    }

    .footer {
      margin-top: 280px;
      font-size: 10px;
      text-align: center;
    }
  </style>
</head>

<body>
  <table width="100%" class="header-table">
    <tr>
        <td align="left" style="width: 50%;">
            <img src="{{ public_path('/estatech.png') }}" width="100">
        </td>
        <td align="right" style="width: 50%;">
            {{ \Carbon\Carbon::now()}}
        </td>
    </tr>
  </table>

  <div class="title">Customer Summary</div>

  <div class="container">
    @include('partials.customer-info', ['customer' => $booking->customer])
    @include('partials.article-info', ['booking' => $booking])
    @include('partials.installments', ['payment_plan' => $booking->paymentPlan])
    @include('partials.payment-summary', ['payment_plan' => $booking->paymentPlan])
  </div>

  <div class="footer">Thank you for your business!</div>
</body>

</html>
