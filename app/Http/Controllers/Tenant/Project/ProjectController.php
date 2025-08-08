<?php

namespace App\Http\Controllers\Tenant\Project;

use Exception;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Service\ProjectService;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;
use App\Http\Requests\StorePlotRequest;
use App\Models\tenant\project_module\Plot;
use App\Models\tenant\project_module\Block;
use App\Models\tenant\project_module\Project;
use App\Models\tenant\project_module\PlotCategory;
use Illuminate\Validation\ValidationException;
use App\Http\Requests\UpdatePlotRequest;
use App\Models\tenant\project_module\BlockType;
use App\Models\tenant\Booking\Booking;

class ProjectController extends Controller
{
    protected $projectService;
    public function __construct(ProjectService $projectService)
    {
        $this->projectService = $projectService;
    }

    public function index()
    {
        $project_inventory = Plot::with(['project:id,name', 'block:id,name,project_id,block_type_id', 'block.blockType', 'plot_category:id,name'])->get();
        $project_inventory->each(function ($plot) {
                $plot->block_type_name = $plot->block->blockType->name ?? 'N/A';
            });
        $projects = Project::with('blocks:id,project_id,name',)->get(['id', 'name']);
        return Inertia::render('TenantPages/Project/Index', [
            'project_inventory' => $project_inventory,
            'projects' => $projects,
        ]);
    }

    public function create()
    {
        return Inertia::render('TenantPages/Project/Create');
    }

    public function storeProject(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:60|unique:projects,name',
        ]);

        try {
            $project = $this->projectService->store_project($request->name);
            return redirect()->route('project.list')->with('success', 'Project created successfully!');
        } catch (Exception $e) {
            return redirect()->back()
                ->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function project_list()
    {
        $projects = $this->projectService->fetch_projects();
        // dd($projects);
        return Inertia::render('TenantPages/Project/ProjectList', [
            'projects' => $projects,
        ]);
    }


    public function see_project($id)
    {
        $project = Project::where('id', $id)->get();
        $project = $project->first();
        return Inertia::render('TenantPages/Project/SeeProject', [
            'project' => $project,
        ]);
    }

    public function show_update_project($id)
    {
        $project = Project::findOrFail($id);

        return Inertia::render('TenantPages/Project/UpdateProject', [
            'project' => $project,
        ]);
    }

    public function update_project(Request $request, $id)
    {
        $project = Project::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $project->update($validated);

        return redirect()->route('project.list')->with('success', 'Project updated successfully!');
    }


    public function delete_project($id)
    {
        try {
            $project = Project::find($id);

            if ($project) {
                $project->delete();
                return redirect()->route('project.list')->with('success', 'Project deleted successfully!');
            }
            return redirect()->route('project.list')->with('error', 'No Project found.');
        } catch (Exception $e) {
            return redirect()->route('project.list')->with('error', 'Something went wrong: ' . $e->getMessage());
        }
    }


    //Block
    public function create_block()
    {
        $projects = $this->projectService->fetch_projects();
        return Inertia::render('TenantPages/Project/CreateBlock', [
            'projects' => $projects,
            "block_types" => BlockType::getBlockTypes(),
        ]);
    }

    public function store_block(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:60|unique:blocks,name',
            'project_id' => 'required|integer|exists:projects,id',
            'block_type_id' => 'required|integer|exists:block_types,id',
        ]);

        try {
            $project = $this->projectService->store_block($request->name, $request->project_id, $request->block_type_id);
            return redirect()->route('block.list')->with('success', 'Block created successfully!');
        } catch (Exception $e) {
            return redirect()->back()
                ->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function block_list()
    {
        $blocks = $this->projectService->fetch_blocks();
        return Inertia::render('TenantPages/Project/BlockList', [
            'blocks' => $blocks,
        ]);
    }

    public function see_block($id)
    {
        $block = Block::with('project:id,name', 'blockType:id,name')->where('id', $id)->first();
        return Inertia::render('TenantPages/Project/SeeBlock', [
            'block' => $block,
        ]);
    }

    public function show_update_block($id)
    {
        $block = Block::with('project')->findOrFail($id);
        $projects = Project::select('id', 'name')->get();

        return Inertia::render('TenantPages/Project/UpdateBlock', [
            'block' => $block,
            'projects' => $projects,
            'block_types' => BlockType::getBlockTypes(),
        ]);
    }



    public function update_block(Request $request, $id)
    {
        $block = Block::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'project_id' => 'required|exists:projects,id',
            'block_type_id' => 'required|exists:block_types,id',
        ]);

        $block->update($validated);

        return redirect()->route('block.list')->with('success', 'Block updated successfully.');
    }

    public function delete_block($id)
    {
        try {
            $block = Block::find($id);

            if ($block) {
                $block->delete();
                return redirect()->route('block.list')->with('success', 'Block deleted successfully!');
            }
            return redirect()->route('Block.list')->with('error', 'No Block found.');
        } catch (Exception $e) {
            return redirect()->route('project.list')->with('error', 'Something went wrong: ' . $e->getMessage());
        }
    }


    //Plot
    public function create_plot()
    {
        $projects = $this->projectService->fetch_projects();
        $blocks = $this->projectService->fetch_blocks();
        $plot_categories = $this->projectService->fetch_plot_categories();
        return Inertia::render('TenantPages/Project/CreatePlot', [
            'projects' => $projects,
            'blocks' => $blocks,
            'plot_categories' => $plot_categories
        ]);
    }

    public function store_plot(StorePlotRequest $request)
    {
        $validated = $request->validated();
        $plot_data = [
            'size' => $request->unit === 'marla' ? 0 : $request->size,
            'marla_quantity' => $request->unit === 'marla' ? $request->marla_quantity : null,
            'dimension' => $request->dimension,
            'street_number' => $request->streetNo,
            'plot_number' => $request->plotNo,
            'reg_number' => $request->RegNo,
            'price' => $request->price,
            'project_id' => $request->project,
            'block_id' => $request->type,
            'plot_category_id' => $request->category,
            'unit' => $request->unit,
        ];

        try {
            $this->projectService->store_plot($plot_data);
            return redirect()->route('plot.list')->with('success', 'Plot created successfully!');
        } catch (\Exception $e) {
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function plot_list()
    {
        $plots = $this->projectService->fetch_plots();
        return Inertia::render('TenantPages/Project/PlotList', [
            'plots' => $plots,
        ]);
    }

    public function show_update_plot($id)
    {
        $singlePlot = Plot::findOrFail($id);

        return Inertia::render('TenantPages/Project/UpdatePlot', [
            'singlePlot' => $singlePlot,
            'projects' => Project::select('id', 'name')->get(),
            'blocks' => Block::select('id', 'name', 'project_id')->get(),
            'plot_categories' => PlotCategory::select('id', 'name')->get(),
        ]);
    }

    public function see_plot($id)
    {
        $singlePlot = Plot::findOrFail($id)->toArray();
        return Inertia::render('TenantPages/Project/SeePlot', [
            'singlePlot' => $singlePlot,
            'projects' => Project::select('id', 'name')->get(),
            'blocks' => Block::select('id', 'name', 'project_id')->get(),
            'plot_categories' => PlotCategory::select('id', 'name')->get(),
        ]);
    }



    public function view_plot_inventory($id)
    {
        $single_plot_inventory = Plot::with([
            'project:id,name',
            'block:id,name',
            'plot_category:id,name'
        ])->find($id);
        return Inertia::render('TenantPages/Project/ViewPlot', [
            'single_plot_inventory' => $single_plot_inventory,
        ]);
    }


    public function update_plot_inventory($id)
    {
        $single_plot_inventory = Plot::with([
            'project:id,name',
            'block:id,name',
            'plot_category:id,name'
        ])->find($id);
        $projects = $this->projectService->fetch_projects();
        $blocks = $this->projectService->fetch_blocks();
        $plot_categories = $this->projectService->fetch_plot_categories();
        return Inertia::render('TenantPages/Project/UpdatePlotInventory', [
            'single_plot_inventory' => $single_plot_inventory,
            'projects' => $projects,
            'blocks' => $blocks,
            'plot_categories' => $plot_categories
        ]);
    }

    public function update_plot(UpdatePlotRequest $request, $id)
    {
        try {
            $plot = Plot::findOrFail($id);
            $validated = $request->validated();

            DB::beginTransaction();

            $isMarla = $validated['unit'] === 'marla';
            $size = $isMarla ? $validated['marla_quantity'] : $validated['size'];
            $total_price = $validated['price'] * $size;

            $plot->update([
                'project_id'        => $validated['project_id'],
                'block_id'          => $validated['block_id'],
                'plot_category_id'  => $validated['plot_category_id'],
                'size'              => $isMarla ? 0 : $validated['size'],
                'marla_quantity'    => $isMarla ? $validated['marla_quantity'] : null,
                'dimension'         => $validated['dimension'],
                'street_number'     => $validated['street_number'],
                'plot_number'       => $validated['plot_number'],
                'reg_number'        => $validated['reg_number'],
                'price'             => $validated['price'],
                'total_price'       => $total_price,
                'unit'              => $validated['unit'],
            ]);

            DB::commit();

            return redirect()->route('plot.list')->with('success', 'Plot updated successfully!');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::error('Plot update failed: ' . $th->getMessage());
            return redirect()->route('plot.list')->with('error', 'Something went wrong. Please try again.');
        }
    }

    public function delete_plot($id)
    {
        try {
            $plot = Plot::find($id);
            return !$plot ? redirect()->route('plot.list')->with('error', 'No Plot found.')
            : (Booking::where('plot_id', $id)->exists()
                ? redirect()->route('plot.list')->with('error', 'Booking for this plot has been done. Can\'t delete plot.')
                : (function () use ($plot) {
                    $plot->delete();
                    return redirect()->route('plot.list')->with('success', 'Plot deleted successfully!');
                })());
        } catch (Exception $e) {
            return redirect()->route('plot.list')->with('error', 'Something went wrong: ' . $e->getMessage());
        }
    }


    public function plot_inventory_update_store(Request $request, $id)
    {
        $plot = Plot::findOrFail($id);

        $validated = $request->validate([
            'project_id' => 'sometimes|required|exists:projects,id',
            'block_id' => 'sometimes|required|exists:blocks,id',
            'plot_category_id' => 'sometimes|required|exists:plot_categories,id',
            'size' => 'sometimes|required|numeric',
            'dimension' => 'sometimes|required|string',
            'street_number' => 'sometimes|required|string',
            'plot_number' => 'sometimes|required|string|unique:plots,plot_number,' . $id,
            'reg_number' => 'sometimes|required|string|unique:plots,reg_number,' . $id,
            'price' => 'sometimes|required|numeric',
            'unit' => 'sometimes|required|string|in:sq ft,sq yrd',
        ]);

        $plot->update($validated);

        return redirect()->route('plot.list')->with('success', 'Plot updated successfully!');
    }

    public function delete_plot_inventory($id)
    {
        try {
            $plot = Plot::find($id);

            if ($plot) {
                $plot->delete();
                return response()->json(['message' => 'Plot deleted successfully.'], 200);
            }

            return response()->json(['error' => 'Plot not found.'], 404);
        } catch (Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
