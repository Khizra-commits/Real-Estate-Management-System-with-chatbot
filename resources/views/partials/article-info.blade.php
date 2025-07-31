<!DOCTYPE html>
<html>
<head>
<style>
    .article-title {
        margin: 5px 20px;
        font-weight: bold;
        font-size: 14px;
    }

    .article-row {
        clear: both;
        margin-bottom: 10px;
        margin-left: 20px;
    }

    .article-col {
        float: left;
        width: 30%;
        margin-right: 0%;
    }

    .article-col label {
        font-size: 12px;
    }

    .article-input {
        border: none;
        border-bottom: 1.5px solid black;
        font-size: 11px;
        text-align: center;
        width: 25%;
        background: transparent;
    }

    .article-input-wide {
        width: 50%;
    }
</style>
</head>
<body>
<br><br>
<div class="article-title">Article Information</div>

<div class="article-row">
    <div class="article-col">
        <label>Article No.
            <input class="article-input article-input-wide" type="text" value="{{ $booking->plot->plot_no ?? '-' }}">
        </label>
    </div>
    {{-- <div class="article-col">
        <label>Type:
            <input class="article-input article-input-wide" type="text" value="{{ $booking->plot->name ?? '-' }}">
        </label>
    </div> --}}
    <div class="article-col">
        <label>Size:
            <input class="article-input article-input-wide" type="text" value="{{ $booking->plot->size ?? '-' }}">
        </label>
    </div>
    <div class="article-col">
        <label>Rate:
            <input class="article-input article-input-wide" type="text" value="{{ $booking->plot->price ?? '-' }}">
        </label>
    </div>
</div>

<div class="article-row">
    <div class="article-col">
        <label>Total Amount:
            <input class="article-input article-input-wide" type="text" value="{{ $booking->total_price ?? '-' }}">
        </label>
    </div>
    <div class="article-col">
        <label>Discount:
            <input class="article-input article-input-wide" type="text" value="{{ $booking->discount ?? '-' }}">
        </label>
    </div>
    <div class="article-col">
        <label>Agreed Amount:
            <input class="article-input article-input-wide" type="text" value="{{ $booking->agreed_amount ?? '-' }}">
        </label>
    </div>
</div>

{{-- Uncomment if needed later
<div class="article-row">
    <div class="article-col">
        <label>Received Amount:
            <input class="article-input article-input-wide" type="text" value="{{ $booking->plot->received_amount ?? '-' }}">
        </label>
    </div>
    <div class="article-col">
        <label>Outstanding Amount:
            <input class="article-input article-input-wide" type="text" value="{{ $booking->plot->balance_amount ?? '-' }}">
        </label>
    </div>
</div>
--}}
</body>
</html>
