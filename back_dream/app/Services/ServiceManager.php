<?php
namespace App\Services;

use App\Repositories\ServiceRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use App\Models\Service;

class ServiceManager
{
    protected ServiceRepositoryInterface $serviceRepository;

    public function __construct(ServiceRepositoryInterface $serviceRepository)
    {
        $this->serviceRepository = $serviceRepository;
    }

    public function getAllServices(): Collection
    {

        return $this->serviceRepository->getAll();
    }

    public function createService(array $data): Service
    {

        // if (isset($data['image'])) {
        // }

        return $this->serviceRepository->create($data);
    }

    public function getServiceDetails(int $id): ?Service
    {
        return $this->serviceRepository->findById($id);
    }

    public function updateService(int $id, array $data): bool
    {
        return $this->serviceRepository->update($id, $data);
    }

    public function removeService(int $id): bool
    {
        return $this->serviceRepository->delete($id);
    }
}