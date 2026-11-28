<?php

use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\ServiceController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});


require __DIR__.'/auth.php';

Route::get('services',[ServiceController::class , 'index']);
Route::get('projects', [ProjectController::class , 'index']);
Route::get('reviews', [ReviewController::class , 'index']);
Route::post('reviews', [ReviewController::class , 'store']);
Route::put('reviews', [ReviewController::class , 'update']);
Route::delete('reviews', [ReviewController::class , 'destroy']);
Route::post('/payments/stripe/webhook', [PaymentController::class, 'webhook']);

Route::middleware('auth:sanctum')->group(function () {
  Route::get('services/like',[ProfileController::class , 'index']);
  Route::post('/services/{service}/like', [ServiceController::class, 'like']);
  Route::delete('/services/{service}/like', [ServiceController::class, 'unlike']);
  Route::post('/plans/{plan}/checkout', [PaymentController::class, 'checkout']);
});