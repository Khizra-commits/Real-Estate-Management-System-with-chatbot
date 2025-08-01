<!DOCTYPE html>
<html>
<head>
<style type="text/css">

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
  .clear{
    clear: both;
  }
  input[type=text]
  {
    border-top: 0;
    border-right: 0;
    border-left: 0;
    border-bottom: 1.5px solid black;
    font-size: 11px;
    text-align: center;
    background-color: transparent;
  }
  .main-section .row .col{
    width: 25%;
    margin-right: 30px;
    padding-right: 11px;
    float: left;
    line-height: 1rem;
  }
  .main-section .col label{
    font-size: 11px;
    /*font-weight: bold;*/
  }
  .main-section .row .col .check{
    vertical-align: middle;
    margin-top: 11px;
    margin-right:  90px;
  }
.signature{
    text-align: center;
    position: absolute;
    margin-left: 76%;
    top:  66.5%;
    font-size:11px;
 }
.plotbox{
  vertical-align: middle;
  border-radius:0.5em  ;
  border:1px solid green;
  margin-top:2%;
  margin-left:11px;
  height:20px;
  padding:5px;
  color:green;
  background-color: #BFC579;
  font-weight:300;
  text-align:center;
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
body {
    font-family: myFirstFont;
    font-size: 5pt;
    margin: 0;
    padding: 20px;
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
    <div class="title">Booking Form</div>

<div class="container">

    <div class="main-section">
    <div class="row clear margin">
        <div class="col margin" style="width: 50%; float:left">
            <label>Serial No <input style="width: 50%" value="{{$booking->id}}" type="text"></label>
        </div>

        <div class="col margin" style="width: 50%; float:left">
            <label>Reg. No <input style="width: 50%" value="{{$booking->registry}}" type="text"></label>
        </div>
    </div>

     <div class="row clear margin">
          <div class="col margin" style="width: 100%">
            <label>Name of Applicant <input style="width: 63.5%" value="{{ucwords($booking->customer->name)}}" type="text"></label>
          </div>
     </div>

    <div class="row clear margin">
      <div class="col margin" style="width: 100%">
            <label>Father's/ Husband Name <input style="width:59%" value="{{ucwords($booking->customer->details->father_name)}}" type="text"></label>
        </div>
    </div>

    <div class="row clear margin">
      <div class="col margin" style="width: 60%">
        <label>CNIC No. <input style="width: 82%" value="{{$booking->customer->details->cnic_no}}" type="text"></label>
      </div>
      <div class="col margin" style="width: 40%">
        <label>Profession <input style="width: 60%" value="{{$booking->customer->details->designation->title}}" type="text"></label>
      </div>
    </div>

    <div class="row clear margin">
       <div class="col margin" style="width: 100%">
            <label>Present Postal Address: <input style="width: 78%" value="{{$booking->customer->details->temporary_address}}" rows="2" type="text"></label>
        </div>
    </div>

    <div class="row clear margin">
       <div class="col margin" style="width: 100%">
            <label>Permanent Address: <input style="width: 82%" value="{{$booking->customer->details->permanent_address}}" rows="2" type="text"></label>
        </div>
    </div>

    <div class="row clear margin">
       <div class="col margin" style="width: 50%">
            <label>Office Tel. No. <input style="width: 70%" value="" type="text"></label>
        </div>
    </div>

    <div class="row clear margin">
        <div class="col margin" style="width: 50%">
            <label>Cell No. <input style="width: 77%" value="{{$booking->customer->details->contact_no}}" type="text"></label>
        </div>
       <div class="col margin" style="width: 70%;margin-left:-7%">
            <label>Email <input style="width: 64.5%" value="{{$booking->customer->email}}" type="text"></label>
          </div>
    </div>
<br>

  <div class="clear">
    <!-- Plot Type Section -->
    <div class="row clear">
        <div class="col" style="width:20%; margin-top:2%;">
            <b style="font-size:11px;"> Plot Type </b>
            <p style="font-size:11px; color:green;;"> (Please Tick on Desired Type)</p>
        </div>
        <div class="col" style="margin-top: 3%">
            <label>
                <input type="checkbox" name="plot_type[]" value="Main Commercial">
                Main Commercial
            </label>
        </div>
        <div class="col" style="margin-top: 3%">
            <label>
                <input type="checkbox" name="plot_type[]" value="Mini Commercial">
                Mini Commercial
            </label>
        </div>
        <div class="col" style="margin-top: 3%">
            <label>
                <input type="checkbox" name="plot_type[]" value="Residential">
                Residential
            </label>
        </div>
    </div>

    <!-- Plot Size Section -->
    <div class="row clear">
        <div class="col" style="width:20%;margin-top:2%;">
            <b style="padding:0; margin:0; font-size:11px;"> Plot Size </b>
            <p style="font-size:11px; color:green;padding:0; margin-top:-2%;"> (Please Tick on Desired Size)</p>
        </div>
        <div class="col" style="width:5%; margin-top: 3%">
            <label>
                25'x50'
            </label>
        </div>
        <div class="col" style="width:5%;margin-top: 3%">
            <label>
                30'x60'
            </label>
        </div>
        <div class="col" style="width:5%;margin-top: 3%">
            <label>
                35'x65'
            </label>
        </div>
        <div class="col" style="width:5%;margin-top: 3%">
            <label>
                50'x90'
            </label>
        </div>
        <div class="col" style="width:20%;margin-top: 3%">
            <label>
                Other
                <input type="text" name="plot_size_other" placeholder="Specify" style="margin-left: 11px; width: 50%; border: none; border-bottom: 1px solid black;">
            </label>
        </div>
    </div>
</div>
<br><br
    <div class="row clear margin">
    <br>
      <h2> <center> Payment Details </center></h2>
    </div>
<br>
    <div class="row clear margin">
        <div class="col margin" style="width: 60%;">
           <label>Name of Bank: <input style="width: 70%" value="" type="text"></label>
        </div>
        <div class="col margin" style="width: 40%">
            <label>Amount: <input style="width: 50%" value="{{$booking->agreed_amount}}" type="text"></label>
        </div>
    </div>

    <div class="row clear margin">
        <div class="col " style="width: 65%">
            <label> Pay Orders/Bank Draft # <input style="width: 65%" value="{{$booking->customer->contact_no}}" type="text"></label>
        </div>
        <div class="col " style="width: 30%; margin: 0; padding: 0;">
          <label>Dated: <input style="width: 40%" value="{{ \Carbon\Carbon::parse($booking->created_at)->format('Y-m-d') }}" type="text"></label>
        </div>
    </div>
    <div class="row clear margin" style="font-size:11px; margin-top: 2%;margin-left: 8%; margin-right: 30%; margin-bottom: 2%;">
        <strong>Note:</strong> Registration Fee Rs 10,000 (non-refundable) per plot has to be paid along with the plot payment with each application.
    </div>
     <div class="row clear margin" style="font-size:11px;">
        I hereby declare that the above particulars are correct and I am desirous to become a member in accordance with the terms and conditions of Esta Tech.</p>
    </div>
    <div class="row clear margin" style="margin-top:6%;">
        <div class="col " style="width: 50%">
            <label> Specimen Signature: <input style="width: 55%" value="" type="text"></label>
        </div>
        <div class="col " style="width: 50%; margin: 0; padding: 0;">
          <label>Applicant Signature: <input style="width: 55%" value="" type="text"></label>
        </div>
    </div>
    <div class="row clear margin">
        <!-- <hr style="border-top:1px dotted black"> -->
    </div>
<br><br>
    <div class="row clear margin">
        <div class="col" style="float:left;">
        <!-- <img src="graphics/logo/logo.jpg" width="50px" height="50px" /> -->
        </div>
        <div class="row clear">
              <h2> <center> (For Office Use Only)</center></h2>
        </div>
        <br><br>

    </div>
    <div class="row clear margin">
        <div class="col" style="width: 100%;">
            <label>Comments: <input style="width: 80%" value="" type="text"></label>
        </div>
    </div>
    <div class="row clear margin">
        <div class="col" style="width: 50%;">
            <label>Date: <input style="width: 67%" value="" type="text"></label>
        </div>
    </div>
    <div class="row clear" style="margin-top: 8%;">
        <div class="col" style="width: 50%">
            <label> Signature No.<input style="width: 50%" value="{{$booking->file_number}}" type="text"></label>
        </div>
        <div class="col" style="width: 50%;margin-left:-15%">
            <label>Stamp:  <input style="width: 67%" value="" type="text"></label>
        </div>
    </div>
    </div>
</div>
</body>
</html>


{{-- TODO: Extra code cleanup --}}
