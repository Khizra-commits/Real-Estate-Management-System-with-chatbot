<!DOCTYPE html>
<html>
<head>

  <title>Application Form</title>


  <style type="text/css">

@font-face {
   font-family: myFirstFont;
   src: url(sharefonts.net.txt);
}

   header {
                position: fixed;
                top: 10px;
                left: 0px;
                right: 0px;
                /*height: 50px;*/

                /** Extra personal styles **/
                /*background-color: #03a9f4;
                color: white;*/
              /*  text-align: center;
                line-height: 35px;*/
            }

            footer {
                position: fixed;
                bottom: 70px;

              /*  height: 50px; */

                /** Extra personal styles **/
             /*   background-color: #03a9f4;
                color: white;
                text-align: center;
                line-height: 35px;*/
            }

            .page{
                /*border: 1px solid #000;*/
                /*margin-top:10%; */
                margin-left: 2.5%;
                margin-right: 2.5%;


            }

   body{

   font-family: myFirstFont;
   font-size: 12pt;

}

    *{

        margin: 0;
        padding: 0;
     }

     /* GENERAL CSS APPLY ALL SECTIONS*/


  .margin{
    padding-top: 6px;
  }

  .title{

    text-align: center;
    font-weight: bold;
  }


  .container1{

    margin-left: 7%;
    margin-right: 5%;

  }

  .image-section1{

    width: 100px;
    height: 100px;


    text-align: center;
    position: absolute;
    margin-left:  -5%;
/*    top:  -500%;*/
    bottom:  10%;


  }

  .title1{

    text-align: center;
    margin-top: 2%;
    background: #a8a8a8;
    color: #fff;
    width: 30%;
    height: 2%;
    border-radius: 15px;
    vertical-align: middle;
    line-height: 29px;
    margin-left: 34.5%;
  }



  .clear{

    clear: both;
  }

  .top-section{
    margin-left: 4%;
  }

  input[type=text]
  {



    border-top: 0;
    border-right: 0;
    border-left: 0;
    border-bottom: 1.5px solid black;
    font-size: 14px;
    text-align: center;
    background-color: transparent;


  }

/*  #START=> APPARTMENT SECTION */

  .main-section .row .col{


    width: 25%;
    margin-right: 30px;
    padding-right: 10px;
    float: left;
    line-height: 1.5rem;
  }

  .main-section .row{

    /*margin-left: 4%;*/


  }

  .main-section .col label{
    font-size: 14px;
    /*font-weight: bold;*/
  }



  .main-section .row .col .check{
    vertical-align: middle;
    margin-top: 10px;
    margin-right:  90px;
  }

/*  #END=> APPARTMENT SECTION */







/*  #END=> OFFICE USE SECTION */

/*  #START=>  IMAGE SECTION */

.image-section{

    width : 120px;
    height: 98px;
    border: 1px solid #000;
    text-align: center;
    position: absolute;
    margin-left: 77%;
    top:  17%;

}
.signature{
    text-align: center;
    position: absolute;
    margin-left: 76%;
    top:  66.5%;
    font-size:12px;

}
.authorize{
    text-align: center;
    position: absolute;
    margin-left: 81%;
    top:  87.5%;
    font-size:12px;
    width:150px;

}

.box{
  width: 130px;
  border: 1px solid #000;
  height: 80px;
}

/* .plotdetailbox {
  padding:13px;
  background-color:#C7D1BF;
  width: 96%;
  font-size: 13.5px;
  border: 1px dotted #green;
  height: 90px;
  text-align:center;

  /* margin-left: 3.5px; */
} */
.plotbox{
  vertical-align: middle;
  border-radius:0.5em  ;
  border:1px solid green;
  margin-top:2%;
  margin-left:10px;
  height:20px;
  padding:5px;
  color:green;
  background-color: #BFC579;
  font-weight:300;
  text-align:center;
}
  small{
    font-size: 14px;
    margin-left: 15;
  }

    .container{
      text-align: justify;
      text-justify:inter-word;
      margin: 3% 7.5% 3% 7.5%;

    }
    .watermark{
      position:absolute;
      opacity:0.5;
      background-image: url('/graphics/logo.png') !important;
      background-repeat:no-repeat;
      height:70%;
      top:50%;
    }

  </style>
</head>
<body style="margin:0;" >

  <main class="page">
    <header>
        <div  class="header">

          <center><h3>Application Form</h3></center>
        </div>
    </header>

     <footer>
           <!-- <center>  <img src="graphics/footer.png" width="100%" /> </center> -->
    </footer>
</main>

<div class="container" style="margin-top:12%;">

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
            <b> Plot Type </b>
            <p style="font-size:10px; color:green;;"> (Please Tick on Desired Type)</p>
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
        {{-- <div class="col" style="margin-top: 3%">
            <label>
                <input type="checkbox" name="plot_type[]" value="Other">
                Other
                <input type="text" name="plot_type_other" placeholder="Specify" style="margin-left: 10px; width: 50%; border: none; border-bottom: 1px solid black;">
            </label>
        </div> --}}
    </div>

    <!-- Plot Size Section -->
    <div class="row clear">
        <div class="col" style="width:20%;margin-top:2%;">
            <b style="padding:0; margin:0;"> Plot Size </b>
            <p style="font-size:10px; color:green;padding:0; margin-top:-2%;"> (Please Tick on Desired Size)</p>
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
                <input type="text" name="plot_size_other" placeholder="Specify" style="margin-left: 10px; width: 50%; border: none; border-bottom: 1px solid black;">
            </label>
        </div>
    </div>
</div>
<div class="row clear margin">
    <!-- <hr style="border-top:1px dotted black"> -->
.........................................................................................................................................................................
</div>
    <div class="row clear margin">
    <br>
      <h3> <center> Payment Details </center></h3>
    </div>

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
    <div class="row clear margin" style="font-size:13px; margin-top: 2%;margin-left: 8%; margin-right: 30%; margin-bottom: 2%;">
        <strong>Note:</strong> Registration Fee Rs 10,000 (non-refundable) per plot has to be paid along with the plot payment with each application.
    </div>
     <div class="row clear margin" style="font-size:13px;">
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
    .........................................................................................................................................................................
    </div>

    <div class="row clear margin">
        <div class="col" style="float:left;">
        <!-- <img src="graphics/logo/logo.jpg" width="50px" height="50px" /> -->
        </div>
        <div class="row clear">
              <h5> <center> (For Office Use Only)</center></h5>
        </div>
        <br>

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

    <div class="row clear margin authorize">
     <table>
        <tr>
          <td> <hr></td>
        </tr>
        <tr>
          <td style="word-spacing:2%; font-size:15px;"><center> <b> Authorized </b> </center></td>
        </tr>
        <tr>
          <td> <center>(Sign & Seal) </center></td>
        </tr>
        <tr>
          {{-- <td> <center>M/s {{EF::appSetting()['app_name']}} </center></td> --}}
        </tr>
     </table>
    </div>
    </div>
</div>





</body>
</html>
