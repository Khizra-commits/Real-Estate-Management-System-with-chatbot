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
use App\Service\StoreOrUpdateBookingService;
class BookingController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('TenantPages/Booking/Index', [
            'bookings' => Booking::with(['plot', 'customer'])
                ->latest()
                ->paginate(10)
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

    public function markAsPaid(Booking $booking): \Illuminate\Http\RedirectResponse
    {
        $booking->update(['status' => 'confirmed']);
        $booking->plot->update(['status' => true]); // Mark plot as sold

        return Redirect::route('bookings')
            ->with('success', 'Booking marked as paid successfully.');
    }

    public function application_form($id)
    {
        $booking = Booking::with(['customer', 'plot'])->findOrFail($id);
        // return view('pdf.application_form', compact('booking'));
        $pdf = Pdf::loadView('pdf.application_form', compact('booking'));
        return $pdf->stream('application_form_' . $booking->id . '.pdf');
    }
}
