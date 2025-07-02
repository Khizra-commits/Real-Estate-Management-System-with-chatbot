<!DOCTYPE html>
<html>
<head>
    <title>Cancel Booking</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 12px;
            margin: 0;
            padding: 20px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            background-color: white; /* removes gray fill from th */
        }
        .main-title {
            text-align: center;
            font-size: 20px;
            font-weight: bold;
            margin-bottom: 30px;
            text-transform: uppercase;
        }
        .section-title {
            margin-top: 30px;
            margin-bottom: 10px;
            font-size: 14px;
            font-weight: bold;
            text-decoration: underline;
        }
        .header-table {
            margin-bottom: 20px;
            border: none;
        }
        .header-table td {
            border: none;
        }
        .footer {
            margin-top: 80px;
            font-size: 10px;
            text-align: center;
        }
    </style>
</head>
<body>
    {{-- HEADER --}}
    <table class="header-table">
        <tr>
            <td>
                <img src="{{ public_path('/estatech.png') }}" width="100">
            </td>
            <td style="text-align:right;">
                <strong>Date:</strong> {{ now()->format('Y-m-d') }}
            </td>
        </tr>
    </table>

    <div class="main-title">Cancel Booking Form</div>

    {{-- CUSTOMER DETAILS --}}
    <div class="section-title">Customer Details</div>
    <table>
        <tr>
            <th>Name</th>
            <td>{{ $cancelBooking->booking?->customer?->name ?? '-' }}</td>
        </tr>
        <tr>
            <th>CNIC</th>
            <td>{{ $cancelBooking->booking?->customer?->details?->cnic_no ?? '-' }}</td>
        </tr>
        <tr>
            <th>Contact</th>
            <td>{{ $cancelBooking->booking?->customer?->details?->contact_no ?? '-' }}</td>
        </tr>
        <tr>
            <th>Remarks</th>
            <td>{{ $cancelBooking->remarks ?? '-' }}</td>
        </tr>
    </table>

    {{-- UNIT DETAILS --}}
    <div class="section-title">Unit (Plot) Details</div>
    <table>
        <tr>
            <th>Registry</th>
            <td>{{ $cancelBooking->booking?->registry ?? '-' }}</td>
        </tr>
        <tr>
            <th>Plot Number</th>
            <td>{{ $cancelBooking->booking?->plot?->plot_number ?? '-' }}</td>
        </tr>
        <tr>
            <th>Block</th>
            <td>{{ $cancelBooking->booking?->plot?->block?->name ?? '-' }}</td>
        </tr>
        <tr>
            <th>Size</th>
            <td>
                {{ $cancelBooking->booking?->plot?->size ?? '-' }}
                {{ $cancelBooking->booking?->plot?->unit ?? '' }}
            </td>
        </tr>
        <tr>
            <th>Agreed Amount</th>
            <td>Rs {{ number_format($cancelBooking->booking?->agreed_amount ?? 0, 2) }}</td>
        </tr>
        <tr>
            <th>Refund Amount</th>
            <td>Rs {{ number_format($cancelBooking->refund_amount ?? 0, 2) }}</td>
        </tr>
        <tr>
            <th>Deduction Amount</th>
            <td>Rs {{ number_format($cancelBooking->deduction_amount ?? 0, 2) }}</td>
        </tr>
        <tr>
            <th>Status</th>
            <td>{{ $cancelBooking->status ?? '-' }}</td>
        </tr>
    </table>
    <br>
    <br>
    {{-- APPROVAL DETAILS --}}
    <p>Approved On: {{$cancelBooking->created_at?: '-' }}</p>
    <div class="footer">
        Thank you for your business!
    </div>
</body>
</html>
