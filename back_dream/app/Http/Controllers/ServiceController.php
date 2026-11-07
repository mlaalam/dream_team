<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Http\Requests\StoreServiceRequest;
use App\Http\Requests\UpdateServiceRequest;
use App\Services\ServiceManager;

class ServiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
      protected ServiceManager $serviceManager;

      public function __construct(ServiceManager $serviceManager)
      {
          $this->serviceManager = $serviceManager;
      }

      public function index()
      {
          $services = $this->serviceManager->getAllServices();
          return response()->json([
              'success' => true,
              'data' => $services
          ], 200);
      }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreServiceRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Service $service)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateServiceRequest $request, Service $service)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Service $service)
    {
        //
    }
}
