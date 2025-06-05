<!DOCTYPE html>
<html>
<head>
    <title>Payment Plan</title>
    <style>
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
        th {
            background-color: #f4f4f4;
        }
        .status-paid {
            background-color: #d1fae5;
            color: #065f46;
            padding: 5px 10px;
            border-radius: 5px;
            font-size: 12px;
        }
        .status-pending {
            background-color: #fef3c7;
            color: #92400e;
            padding: 5px 10px;
            border-radius: 5px;
            font-size: 12px;
        }
        .status-overdue {
            background-color: #fee2e2;
            color: #b91c1c;
            padding: 5px 10px;
            border-radius: 5px;
            font-size: 12px;
        }
        .status-default {
            background-color: #e5e7eb;
            color: #374151;
            padding: 5px 10px;
            border-radius: 5px;
            font-size: 12px;
        }
        .summary-table {
            margin-top: 90px;
            width: 100%;
            border-collapse: collapse;
        }
        .summary-table th, .summary-table td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
        }
        .summary-table th {
            background-color: #f4f4f4;
            font-weight: bold;
        }
        .logo {
            position: absolute;
            top: 7px;
            right: 20px;
            width: 120px; /* Adjust the width as needed */
        }
        footer {
            position: fixed;
            bottom: 20px;
            left: 0;
            width: 100%;
            text-align: center;
            font-size: 14px;
            color: #555;
        }
    </style>
</head>
<body>
    <!-- Add the logo -->
    <img src="{{ public_path('estatech.png') }}" alt="Estatech Logo" class="logo">

    <div>
        <h1 style="margin-bottom: 20px; margin-top: 80px; font-size: 24px; font-weight: bold; text-align: center;">Installment Plan</h1>
        <div style="margin-bottom: 20px;">
            <h2 style="font-size: 18px; font-weight: 600;">Payment Plan Details</h2>
            @if ($payment_plan->booking)
                <p><b>Booking Registry: </b>{{ $payment_plan->booking->registry }}
                <span>(Plt# <{{ $payment_plan->booking->plot->plot_number }},
                    St# <{{$payment_plan->booking->plot->street_number}})</span></p>
                <p><b>Customer Name: </b>{{ $payment_plan->booking->customer->name }}</p>
            @else
                <p>Loading booking details...</p>
            @endif
        </div>

        <table>
            <thead>
                <tr>
                    <th>Installment #</th>
                    <th>Amount</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Paid Date</th>
                </tr>
            </thead>
            <tbody>
                @if ($payment_plan->installments && is_iterable($payment_plan->installments))
                    @foreach ($payment_plan->installments as $installment)
                        <tr>
                            <td>
                                {{ $installment->installment_number === 1 ? '1 (Down Payment)' : $installment->installment_number }}
                            </td>
                            <td>Rs {{ number_format($installment->amount, 2) }}</td>
                            <td>{{ \Carbon\Carbon::parse($installment->due_date)->format('Y-m-d') }}</td>
                            <td>
                                <span class="
                                    {{ $installment->status === 'paid' ? 'status-paid' : '' }}
                                    {{ $installment->status === 'pending' ? 'status-pending' : '' }}
                                    {{ $installment->status === 'overdue' ? 'status-overdue' : '' }}
                                    {{ !in_array($installment->status, ['paid', 'pending', 'overdue']) ? 'status-default' : '' }}
                                ">
                                    {{ ucfirst($installment->status) }}
                                </span>
                            </td>
                            <td>{{ $installment->paid_date ? \Carbon\Carbon::parse($installment->paid_date)->format('Y-m-d') : '-' }}</td>
                        </tr>
                    @endforeach
                @else
                    <tr>
                        <td colspan="5">No installments found.</td>
                    </tr>
                @endif
            </tbody>
        </table>

        <!-- Payment Plan Summary -->
        <table class="summary-table">
            <thead>
                <tr>
                    <th colspan="2" style="text-align: center;">Summary</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Total Installments</td>
                    <td>{{ $payment_plan->installments->count() }}</td>
                </tr>
                <tr>
                    <td>Paid Installments</td>
                    <td>{{ $payment_plan->installments->where('status', 'paid')->count() }}</td>
                </tr>
                <tr>
                    <td>Pending Installments</td>
                    <td>{{ $payment_plan->installments->where('status', 'pending')->count() }}</td>
                </tr>
                <tr>
                    <td>Total Amount</td>
                    <td>Rs {{ number_format($payment_plan->booking->agreed_amount, 2) }}</td>
                </tr>
                <tr>
                    <td>Total Paid</td>
                    <td>Rs {{ number_format($payment_plan->installments->where('status', 'paid')->sum('amount'), 2) }}</td>
                </tr>
                <tr>
                    <td>Total Due</td>
                    <td>Rs {{ number_format($payment_plan->installments->where('status', 'pending')->sum('amount'), 2) }}</td>
                </tr>
            </tbody>
        </table>
    </div>
     <!-- Footer -->
     <footer>
        Thank you for your business ;D
    </footer>
</body>
</html>
