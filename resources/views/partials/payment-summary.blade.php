<!DOCTYPE html>
<html>
<head>
    <style>
        .summary-table {
            margin-left: 150px;
            margin-top: 20px;
            width: 60%;
            border-collapse: collapse;
            text-align: center;
        }
        .summary-table th, .summary-table td {
            border: 1px solid #ddd;
            padding: 3px;
            font-size: 9px;
        }
        .summary-table th {
            background-color: #f4f4f4;
            font-weight: bold;
        }
    </style>
</head>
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
</html>
