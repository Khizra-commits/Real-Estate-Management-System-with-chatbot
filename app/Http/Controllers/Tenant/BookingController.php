<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Tenant\Booking\Booking;
use App\Models\Tenant\Booking\PlotFeature;
use App\Models\tenant\project_module\Project;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Http\Requests\BookingRequest;
use App\Models\Tenant\Booking\CancelBooking;
use App\Models\Tenant\Booking\TransferBooking;
use App\Service\StoreOrUpdateBookingService;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('TenantPages/Booking/Index', [

            'bookings' => Booking::with(['plot', 'customer'])
                ->where('status', '!=', 'cancelled')
                ->latest()
                ->paginate(10)
                ->toArray(),
        ]);
    }

    public function create(): Response
    {
        $projects = Project::select('id', 'name')->get();
        $plotFeatures = PlotFeature::select('id', 'name', 'price_increase_percentage')->get();

        return Inertia::render('TenantPages/Booking/Create', [
            'projects' => $projects,
            'plotFeatures' => $plotFeatures,
        ]);
    }

    public function store(BookingRequest $request, StoreOrUpdateBookingService $action)
    {
        $action->handle($request->validated());

        return redirect()->route('bookings')
            ->with('success', 'Booking created successfully.');
    }

    public function show(Booking $booking): Response
    {
        $plotBooking = $booking->load(['plot', 'customer.details', 'paymentPlan.installments']);

        return Inertia::render('TenantPages/Booking/Show', [
            'booking' => [
                ...$plotBooking->toArray(),
                'created_at' => $plotBooking->created_at->format('Y-m-d'),
            ],
        ]);
    }

    public function edit(Booking $booking): Response
    {
        $projects = Project::select('id', 'name')->get();
        $plotBooking = $booking->load('plot.block.project', 'customer.details');
        $plotFeatures = PlotFeature::select('id', 'name', 'price_increase_percentage')->get();
        $bookingfeatures = $booking->load('features');
        $selectedFeatureIds = $bookingfeatures->features->pluck('id')->toArray();

        return Inertia::render('TenantPages/Booking/Edit', [
            'booking' => [
                ...$plotBooking->toArray(),
                'created_at' => $plotBooking->created_at->format('Y-m-d'),
            ],
            'projects' => $projects,
            'plotFeatures' => $plotFeatures,
            'selectedFeatureIds' => $selectedFeatureIds,
        ]);
    }

    public function update(BookingRequest $request, Booking $booking, StoreOrUpdateBookingService $action)
    {
        $action->handle($request->validated(), $booking);

        return redirect()->route('bookings')
            ->with('success', 'Booking updated successfully.');
    }

    public function destroy(Booking $booking): \Illuminate\Http\RedirectResponse
    {
        $booking->delete();

        return Redirect::route('bookings')
            ->with('success', 'Booking deleted successfully.');
    }

    public function application_form($id)
    {
        $booking = Booking::with(['customer.details', 'plot'])->findOrFail($id);
        // return view('pdf.application_form', compact('booking'));
        $pdf = Pdf::loadView('pdf.application_form', compact('booking'));
        return $pdf->stream('application_form_' . $booking->id . '.pdf');
    }

    public function customerSummary($id)
    {
        $booking = Booking::with(['customer.details', 'plot'])->findOrFail($id);
        $pdf = Pdf::loadView('pdf.customer_summary', compact('booking'));
        return $pdf->stream('customer_summary_' . $booking->id . '.pdf');
    }

    public function cancelBookingForm(Booking $booking)
    {
        $paymentPlan = $booking->paymentPlan;
        $installments = $paymentPlan ? $paymentPlan->installments : [];
        $totalPaid = collect($installments)
            ->where('status', 'paid')
            ->sum('amount');

        $agreedAmount = $booking->agreed_amount;
        $deduction = $agreedAmount * 0.10;

        return Inertia::render('TenantPages/Booking/Cancel', [
            'booking' => $booking->toArray(),
            'agreedAmount' => $agreedAmount,
            'totalPaid' => $totalPaid,
            'deduction' => $deduction,
        ]);

    }

    public function cancelBooking(Request $request, Booking $booking)
    {
        $agreedAmount = $booking->agreed_amount;
        $deduction = $agreedAmount * 0.10;
        $refundAmount = $agreedAmount - $deduction;

        CancelBooking::create([
            'booking_id' => $booking->id,
            'remarks' => $request->input('remarks'),
            'deduction_amount' => $deduction,
            'refund_amount' => $refundAmount,
            'status' => 'pending',
        ]);

        $booking->update(['status' => 'cancelled']);

        return redirect()->route('cancel-bookings')
            ->with('success', 'Booking sent for approval.');
    }

    public function transferBookingForm(Booking $booking)
    {
        $projects = Project::select('id', 'name')->get();
        $booking->load('customer');

        return Inertia::render('TenantPages/Booking/Transfer', [
            'booking' => $booking->toArray(),
            'projects' => $projects,
        ]);
    }

    public function transferBooking(Request $request, Booking $booking)
    {
        $request->validate([
            'customer_id' => 'required|exists:users,id',
            'fee' => 'nullable|numeric|min:0',
            'remarks' => 'nullable|string|max:500',
        ]);

        $transfer = TransferBooking::create([
            'booking_id' => $booking->id,
            'user_id' => $request->input('customer_id'),
            'transfer_fee' => $request->input('transfer_fee', 0),
            'remarks' => $request->input('remarks', ''),
            'status' => 'pending',
        ]);

        return redirect()->route('transfer-bookings')
            ->with('success', 'Booking transfer request submitted successfully.');
    }
}
