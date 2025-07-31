<!DOCTYPE html>
<html>
    <head>
    <style>
        .customer-title {
        margin: 5px 0px;
        font-weight: bold;
        font-size: 14px;
        }

        .customer-row {
        clear: both;
        margin-bottom: 10px;
        }

        .customer-col {
        float: left;
        width: 35%;
        margin-right: 1%;
        }

        .customer-col-half {
        float: left;
        width: 48%;
        margin-right: 4%;
        }

        .customer-col label {
        font-size: 12px;
        }

        .customer-input {
        border: none;
        border-bottom: 1.5px solid black;
        font-size: 11px;
        text-align: center;
        width: 60%;
        background: transparent;
        }

        .customer-input-wide {
        width: 70%;
        }
    </style>
    </head>
    <div class="customer-title">Client Information</div>
        <div class="customer-row">
        <div class="customer-col">
            <label>Serial No. <input class="customer-input" type="text" value="{{ $booking->id ?? '-' }}"></label>
        </div>
        <div class="customer-col">
            <label>Reg. No. <input class="customer-input" type="text" value="{{ $booking->registry ?? '-' }}"></label>
        </div>
        <div class="customer-col">
            <label>File No. <input class="customer-input" type="text" value="{{ $booking->file_no ?? '-' }}"></label>
        </div>
        </div>

        <div class="customer-row">
        <div class="customer-col">
            <label>Name: <input class="customer-input customer-input-wide" type="text" value="{{ ucwords($booking->customer->name) ?? '-' }}"></label>
        </div>
        <div class="customer-col" style="margin-right: 0;">
            <label>S/O: <input class="customer-input customer-input-wide" type="text" value="{{ $booking->customer->details->father_name ?? '-' }}"></label>
        </div>
        </div>

        <div class="customer-row">
        <div class="customer-col">
            <label>CNIC No. <input class="customer-input customer-input-wide" type="text" value="{{ $booking->customer->details->cnic_no ?? '-' }}"></label>
        </div>
        <div class="customer-col" style="margin-right: 0;">
            <label>Cell No. <input class="customer-input customer-input-wide" type="text" value="{{ $booking->customer->details->contact_no ?? '-' }}"></label>
        </div>
        </div>
    </div>
</html>
