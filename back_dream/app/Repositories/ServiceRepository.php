<?php

namespace App\Repositories;


use App\Models\Service;
use Illuminate\Database\Eloquent\Collection;

class ServiceRepository implements ServiceRepositoryInterface
{
    public function getAll(): Collection
    {
        return Service::with('pricings')->get();
    }

    public function findById(int $id): ?Service
    {
        return Service::find($id);
    }

    public function create(array $data): Service
    {
        return Service::create($data);
    }

    public function update(int $id, array $data): bool
    {
        $service = $this->findById($id);
        if ($service) {
            return $service->update($data);
        }
        return false;
    }

    public function delete(int $id): bool
    {
        $service = $this->findById($id);
        if ($service) {
            return $service->delete();
        }
        return false;
    }
}