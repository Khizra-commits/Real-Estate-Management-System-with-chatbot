<!DOCTYPE html>
<html>
<head>
    <title>Invoice</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 12px;
            margin: 0;
            padding: 0;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
        th {
            background-color: #f2f2f2;
            font-weight: bold;
        }
        .header-table {
            margin-bottom: 20px;
            border: none;
        }
        .header-table td {
            border: none;
            padding: 0;
        }
        .title {
            text-align: center;
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 20px;
        }
        .footer {
            margin-top: 50px;
            font-size: 10px;
            text-align: center;
        }
        .paid-stamp {
            color: #fff;
            background: #28a745;
            font-size: 32px;
            font-weight: bold;
            padding: 10px 40px;
            position: absolute;
            top: 80px;
            right: 40px;
            transform: rotate(-20deg);
            opacity: 0.85;
            z-index: 1000;
        }
        .relative { position: relative; }
    </style>
</head>
<body>
    <div class="relative">
        @if($isReceipt)
            <div class="paid-stamp">PAID</div>
        @endif
        <table class="header-table">
            <tr>
                <td>
                    <img src="{{ public_path('/estatech.png') }}" width="100">
                </td>
                <td style="text-align: right;">
                    <strong>{{ $isReceipt ? 'Receipt No:' : 'Invoice No:' }}</strong>
                    {{ $isReceipt ? 'RCPT#' : 'INV#' }}<br>
                    <strong>Date:</strong> {{ \Carbon\Carbon::now()->format('Y-m-d') }}
                </td>
            </tr>
        </table>
        <div class="title">{{ $isReceipt ? 'Receipt' : 'Invoice' }}</div>
    </div>

    <div style="margin-top: 20px;">
      <div style="margin-left: 10px;">
          <p style="margin: 2px 0;"><strong>EstaTech</strong></p>
          <p style="margin: 2px 0;">Somalia</p>
          <p style="margin: 2px 0;">0025256199537571</p>
          <p style="margin: 2px 0;">midow100@gmail.com</p>
      </div>
    </div>
    <br>
    <br>
    <div style="margin-top: 20px; text-align: left;">
      Bill To <br><strong>{{ $customer }}</p></strong>
    </div>
    <br>
    <br>
    <table>
        <tr>
            <th>Installment Amount (Rs)</th>
            <th>Due Date (Rs)</th>
            <th>Paid Date (Rs)</th>
        </tr>
        <tr>
            <td>{{ number_format($installment->amount, 2) }}</td>
            <td>{{ $installment->due_date }}</td>
            <td>{{ $installment->paid_date }}</td>
        </tr>
    </table>
    <br>
    <br>
    <br>
    <br>
    <strong>Booking Details</strong>
    <p>Registry: {{ $booking->registry }}</p>
    <p>Project Name: {{ $projectName }}</p>
    <p>
    Booking Details:
    Plot #{{ $plot->plot_number }},
    Street #{{ $plot->street_number }},
    Block: {{ $blockName }},
    Size: {{ $plot->size }}{{ $plot->unit }}
</p>
    <br>
    <br>
    <div style="margin-top: 20px;">
      <div style="margin-left: 10px;">
          <p style="margin: 2px 0;"><strong>Notes</strong></p>
          <p style="margin: 2px 0;">BANK ACCOUNTS INFORMATION</p>
          <br>
          <p style="margin: 2px 0;">SALAAM SOMALI BANK/p>
          <p style="margin: 2px 0;">o Account Name: EstaTech</p>
          <p style="margin: 2px 0;">o Account No: 123456789</p>
          <br>
          <p style="margin: 2px 0;">MY BANK</p>
          <p style="margin: 2px 0;">o Account Name: EstaTech</p>
          <p style="margin: 2px 0;">o Account No: 987654321</p>
          <br>
          <p style="margin: 2px 0;">PREMIER BANK</p>
          <p style="margin: 2px 0;">o Account Name: EstaTech</p>
          <p style="margin: 2px 0;">o Account No: 1122334455</p>
        </div>
    </div>
    <br>
    <div class="footer">
        Thank you for your business!
    </div>
</body>
</html>
