<!DOCTYPE html>
<html>
<head>
    <title>Transfer Booking</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 12px;
            margin: 0;
            padding: 30px;
        }

        .main-title {
            text-align: center;
            font-size: 15px;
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

        .top-bar {
            display: flex;
            justify-content: ;
            align-items: center;
            margin-bottom: 20px;
        }

        .top-bar img {
            max-width: 100px;

        }

        .blank-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            font-size: 13px;
        }

        .blank-table td {
            padding: 6px 10px;
            border-bottom: 1px solid #000;
            white-space: nowrap;
        }

        .blank-label {
            font-weight: bold;
            padding-right: 5px;
            border-bottom: none !important;
        }

        .blank-table tr td:first-child {
            width: 150px;
        }

        .bordered-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        .bordered-table th, .bordered-table td {
            border: 1px solid #000;
            padding: 6px;
            text-align: left;
            font-size: 12px;
        }

        .footer {
            margin-top: 80px;
            font-size: 11px;
            text-align: center;
        }
    </style>
</head>
<body>

    <!-- Header -->
    <table width="100%" style="margin-bottom: 20px;">
        <tr>
            <td style="text-align: left;">
                <img src="{{ public_path('/estatech.png') }}" width="100" alt="Logo">
            </td>
            <td style="text-align: right;">
                <strong>Date:</strong> {{ now()->format('Y-m-d') }}
            </td>
        </tr>
    </table>


    <div class="main-title">Transfer Booking Form</div>

    <!-- Applicant Info -->
    <h3><u>Applicant Information:</u></h3>
    <table class="blank-table">
        <tr>
            <td class="blank-label">Name:</td>
            <td>{{ $transferBooking->booking?->customer?->name ?? '' }}</td>
            <td class="blank-label">CNIC:</td>
            <td>{{ $transferBooking->booking?->customer?->details?->cnic_no ?? '' }}</td>
            <td class="blank-label">Contact:</td>
            <td>{{ $transferBooking->booking?->customer?->details?->contact_no ?? '' }}</td>
        </tr>
        <tr>
            <td class="blank-label">Remarks:</td>
            <td colspan="5">{{ $transferBooking->remarks ?? '' }}</td>
        </tr>
    </table>

    <!-- Transferred By -->
    <h3><u>Transferred By:</u></h3>
    <table class="blank-table">
        <tr>
            <td class="blank-label">Transfer #:</td>
            <td>{{ $transferBooking->transfer_number ?? '' }}</td>
            <td class="blank-label">Date:</td>
            <td>{{ $transferBooking->transfer_date?->format('Y-m-d') ?? '' }}</td>
        </tr>
        <tr>
            <td class="blank-label">Name:</td>
            <td>{{ $transferBooking->transferred_by?->name ?? '' }}</td>
            <td class="blank-label">CNIC:</td>
            <td>{{ $transferBooking->transferred_by?->details?->cnic_no ?? '' }}</td>
        </tr>
        <tr>
            <td class="blank-label">Father Name:</td>
            <td>{{ $transferBooking->transferred_by?->details?->father_name ?? '' }}</td>
            <td class="blank-label">Contact:</td>
            <td>{{ $transferBooking->transferred_by?->details?->contact_no ?? '' }}</td>
        </tr>
    </table>

    <!-- Article Information -->
    <h3><u>Article Information:</u></h3>
    <table class="blank-table">
        <tr>
            <td class="blank-label">Plot #:</td>
            <td>{{ $transferBooking->booking?->plot?->plot_number ?? '' }}</td>
            <td class="blank-label">Size:</td>
            <td>
                {{ $transferBooking->booking?->plot?->size ?? '' }}
                {{ $transferBooking->booking?->plot?->unit ?? '' }}
            </td>
        </tr>
        <tr>
            <td class="blank-label">Agreed Amount:</td>
            <td>Rs {{ number_format($transferBooking->booking?->agreed_amount ?? 0, 2) }}</td>
            <td class="blank-label">Refund:</td>
            <td>Rs {{ number_format($transferBooking->refund_amount ?? 0, 2) }}</td>
        </tr>
        <tr>
            <td class="blank-label">Received:</td>
            <td>Rs {{ number_format($transferBooking->received_amount ?? 0, 2) }}</td>
            <td class="blank-label">Outstanding:</td>
            <td>Rs {{ number_format($transferBooking->outstanding_amount ?? 0, 2) }}</td>
        </tr>
    </table>
    <br><br>
    <!-- Payment History -->
    <table class="bordered-table">
        <thead>
            <tr>
                <th colspan="7" style="text-align: center;">Payment History</th>
            <tr>
                <th>Sr</th>
                <th>Description</th>
                <th>Debit</th>
                <th>Credit</th>
                <th>Balance</th>
                <th>Status</th>
                <th>Date</th>
            </tr>
        </thead>
        <tbody>
            @php
                $totalDebit = 0;
                $totalCredit = 0;
                $balance = 0;
            @endphp
            @foreach ($transferBooking->booking?->payments ?? [] as $index => $payment)
                @php
                    $debit = $payment->amount;
                    $credit = 0;
                    $balance += $debit - $credit;
                    $totalDebit += $debit;
                @endphp
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td>{{ $payment->description }}</td>
                    <td>Rs {{ number_format($debit, 2) }}</td>
                    <td>Rs {{ number_format($credit, 2) }}</td>
                    <td>Rs {{ number_format($balance, 2) }}</td>
                    <td>{{ $payment->status }}</td>
                    <td>{{ $payment->created_at->format('Y-m-d') }}</td>
                </tr>
            @endforeach
            <tr>
                <td colspan="2" style="text-align: right;"><strong>Total</strong></td>
                <td>Rs {{ number_format($totalDebit, 2) }}</td>
                <td>Rs {{ number_format($totalCredit, 2) }}</td>
                <td>Rs {{ number_format($balance, 2) }}</td>
                <td></td>
                <td></td>
            </tr>
        </tbody>
    </table>
    <br>
    <p>Approved On: {{ $transferBooking->created_at ?? '-' }}</p>

    <div class="footer">
        Thank you for your business!
    </div>
</body>
</html>
