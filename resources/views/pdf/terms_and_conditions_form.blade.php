<html>
    <head>
        <title>Commercial Application Form</title>

        <style>
            /** Define the margins of your page **/

            @font-face
            {
                font-family: "Times New Roman";

            }

            @page {
                margin: 12px 25px;
                font-family: Times New Roman, sans-serif;
            }

            body{
                font-family: Times New Roman, sans-serif;
            }

             ol{
                font-size: 12px;
                text-align: justify;
                text-justify: inter-word;
            }

            h4{
                text-align: center;
            }


            header {
                position: fixed;
                top: -60px;
                left: 0px;
                right: 0px;


                /** Extra personal styles **/
               /* background-color: #302c2c;
                color: white;*/
                text-align: center;
                line-height: 25px;
            }

            footer {
                position: fixed;
                bottom: -60px;
                left: 0px;
                right: 0px;
                height: 50px;

                /** Extra personal styles **/
                background-color: #00648E;
                color: white;
                text-align: center;
                line-height: 35px;
            }

            #
            .inner_lable{
                padding-left: 50px;
                line-height: 30px;
            }
            .lable_value{
                padding-left: 50px;
            }
             .container{

              margin-left: 3%;
              margin-right: 3%;
              margin-top: 4%;
            }

            .in_line{
               display: inline-block;
            }
            .cnic_box{
               height: 15px;
              width: 17px;
              border: 1px solid;
              text-align: center;
              line-height: 15px;
              font-size: 12px;
            }
            .cnic_box_dash{
              background-color: #00648E;
              color: white;
              border: 1px solid black;
              text-align: center;
              line-height: 15px;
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
            .topright {
                position: absolute;
                top: 8px;
                right: 16px;
                font-size: 10.5px;
                margin-top: -85px;
            }
            .head_title_font_size{
                font-size: 13.5px;
            }

            .subject_font_size{
                font-size: 11.5px;
            }
            .body_font_size{
                font-size:10.5px;
            }
            .center{
                text-align: center;
            }
            .margin{
                padding-top: 2px;
              }
            .bg-color {
              background-color:#decab8;
              color: #7b4018;
            }
            .main-section .row .col .check{
        vertical-align: middle;
        margin-top: 5px;

    }



        </style>
    </head>
    <body>
        <title></title>
            <div class="container" style="display: flex; justify-content: space-between; align-items: center;">
                <!-- Left Section: Serial No. and Registration No. -->
                <div class="in_line" style="width: 250px; height: 120px;">
                    <div style="border: 2px solid;">
                        <div style="border: 1px solid; margin: 5px;">
                            <label>Serial No.<input style="width: 63%" value="" type="text"></label><br>
                            <!-- {{$booking->ms}} -->
                            <br>
                            <label>Registration No.<input style="width: 40%" value="{{$booking->plot->reg_no}}" type="text"></label>
                            <p style="margin: 2px;" class="center"><small>(For office use)</small></p>
                        </div>
                    </div>
                </div>

                <!-- Right Section: Logo -->
                <div class="in_line center" style="height: 120px;">
                    <div class="center">
                        <img alt="Logo" src="{{ public_path('estatech.png') }}" style="height: 60px;" />
                    </div>
                </div>
            </div>

                <p class="center" style="margin-top:-19;color: #00648E;">where living with classic style</p>
                <h3 class="center" style="margin-top: -15px;"><span style="background-color:#00648E;color: white;">TERMS AND CONDITIONS</span></h3>

            <p style="text-align: center; font-size: 13px;color: #00648E;">FOR SALE OF RESIDENTIAL TOWER / COMERCIAL PLOTS-TOWERS</p>


                <ol>
                    <li>Allottee/Transferee will have to abide by the rules and regulations of “Esta tech Pvt Ltd” regarding allotment, possession, construction and transfer of plots.The allotee shall pay 15% for corner plot and 20% for Main Boulevard/Dual carriage way.</li>

                    <li>In case of force majeure cancellation of plot due to Government policies, the allottee will be refunded the deposited amount.</li>

                    <li>After clearing all dues liable to be paid against subject plot, demarcations and measurements of the plot will be carried out in the presence of the allottee/transferee or his representative at the time of handling over physical possession of the plot. In case, the total area of the plot exceeds the standards allotted size, the cost of such additional area shall be payable by the allottee/transferee within 30 days of the measurement if approved at such rate as may be intimated by the management</li>

                    <li>In order to secure the loan from a registered loan giving agency for the construction of the house, the allottee/transferee may mortgage the plot to such an agency after obtaining “No Objection Certificate” from the management.</li>


                    <li>The allottee/transferee shall be liable to pay all the taxes (included Sales tax), rates, assessments, duties, charges (including betterment and maintenance charges), cess and imposition which may now or hereinafter be charged or imposed upon or be payable in respect of the said plot to be transferred under any law, rules regulations or by the State for the time being in force.</li>

                    <li>The allottee/transferee shall comply with and abide by all the rules, regulations, bye-laws and such other orders that may be issued from time to time.</li>

                    <li>The allottee/transferee shall within a period of two years from the date of possession of the plot is liable to construct a building in conformity with the construction bye-laws and obtain a completion certificate in accordance with the prescribed procedure. After the prescribed period allottee/transferee shall be liable to pay non utilization charges as fixed from time to time.</li>

                    <li>The management shall have the right to inspect/monitor the construction through its representative at all reasonable timings.</li>

                    <li>The plot shall not be surrounded with bricks/Rcc/blocks/hedges wall etc in any case.</li>

                    <li>In case of any encroachment as mentioned above, in addition to any other action permitted by the “Terms and conditions” of the allotment, may pull down, remove or demolish the encroachment, without any notice, at the risk, cost of the allottee/transferee and the allottee/transferee shall be liable to pay the management the cost so incurred immediately or on removel of the encroachment.</li>

                    <li>The plot shall be used for the sole purpose of erecting a residential/commercial building which ever is applicable.</li>

                    <li>Allottee/Transferee shall be liable to pay proportionate cost of any facility provided by the management for development and/or maintenance of the infrastructure etc. Development charges doesn’t include Gas, Electricity and Telephone which will be charged over and above the development charges based on assessment costs.</li>

                    <li>The allotment is non-transferable except for legal and natural heir or to a person whose application for transfer is accepted by the Managing Committee. Such transfer shall be subject to payment of fee apart from the other dues. Allottee/transferee shall not sub-divide, or part with the possession, or mortgage the plot or any part thereof without prior approval of the management.</li>

                    <li>If for any reason the allottee/transferee surrenders the plot of Esta tech Pvt .Ltd.20% of the total price of the plot plus other duties (if any) shall be forfeited and the balance amount will be refunded subject to the approval of the management of Esta tech Pvt.Ltd.</li>

                    <li>This allotment is non-transferable except for legal and natural heirs or to a person whose application for transfer is accepted by the Management of the Esta tech Pvd.Ltd. according to law. Such transfer shall be subject to payment of fee to Esta tech Pvt. Ltd. apart from other fee.</li>

                    <li>In order to increase the security of our clients & considering the present law and order condition in the country our society will be secured by a boundary wall, the charges of which are over and above the normal development charges as mentioned above and will be paid proportionately by the allottees. </li>
                </ol>

                <hr>

    {{-- <label class="head_title_font_size ">Name: Mr./Mrs./Ms.<input style="width: 80%" value="{{$booking.customer->name}}" type="text"></label><br><br> --}}

    {{-- <label class="head_title_font_size margin">Father's./Husband's Name:<input style="width: 74%" value="Mr-{{$booking.customer->name}}" type="text"></label><br><br> --}}

    {{-- <div class="margin">CNIC NO. --}}
         {{-- @foreach(str_split($booking.customer->cnic) as $key=>$rows) --}}
            {{-- <div class="in_line cnic_box @if($key+1 == 6 || $key+1 == 14) cnic_box_dash @endif">
              {{$rows}}
            </div>
         @endforeach --}}
    {{-- </div><br> --}}

    <label class="head_title_font_size margin">Phone
        {{-- <input style="width: 42%" type="text" value="{{$user->contact}}"> --}}
        Cell<input style="width: 44%"  type="text">
    </label>
    <br><br>


    <label class="head_title_font_size ">Address<input style="width: 44%"  type="text">
        {{-- <input style="width: 90%" value="@if(isset($user->per_address)){{substr($user->per_address,0,75)}} @else {{substr($user->temp_address,0,75)}} @endif &#160;" type="text"> --}}
        <br><br>

        {{-- <input style="width: 100%" value="@if(isset($user->per_address)){{substr($user->per_address,75)}} @else {{substr($user->temp_address,75)}} @endif &#160;" type="text"> --}}
    </label>
    <p style="font-size:12px" >Declaration: I have read carefully all the terms & conditions and I undertake to abide by all rules & regulations of Esta Tech. I will also abide by any future changes in the terms and conditions.</p>

    <div class="row clear" style="float: right; margin-top: 90px;"> <!-- Added margin-top for spacing -->
        <div class="col margin" style="width: 100%;">
            <label> <!-- Flexbox for alignment -->
                <span>Signature of Applicant:</span> <!-- Label text -->
                <input type="text" value=""> <!-- Input field -->
            </label>
        </div>
    </div>

</div>

    </body>
</html>
