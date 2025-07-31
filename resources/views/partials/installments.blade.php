<!DOCTYPE html>
<html>
<head>
    <style>
         .installments-table {
            margin-left: 40px;
            margin-top: 70px;
            width: 90%;
            border-collapse: collapse;
        }
        .installments-table th, .installments-table td {
            border: 1px solid #ddd;
            padding: 3px;
            font-size: 9px;
            text-align: center;
        }
        .installments-table th {
            background-color: #f4f4f4;
            font-weight: bold;
        }
    </style>
</head>
    <table class="installments-table">
        <thead>
            <tr>
            <th colspan="5" style="text-align: center;">
                Payment Plan Installments
            </th>
        </tr>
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
                        <td>{{ ucfirst($installment->status) }}</td>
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
</html>
