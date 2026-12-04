<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreReviewRequest;
use App\Http\Requests\UpdateReviewRequest;
use App\Models\Review;
use Illuminate\Support\Facades\Storage;

class ReviewController extends Controller
{


    public function index(){
      return Review::all();
    }
    private function generateDefaultAvatar(string $name): string
    {
        $encodedName = urlencode(trim($name));

        return "https://ui-avatars.com/api/?name={$encodedName}&background=random&color=fff&size=256";
    }

    public function store(StoreReviewRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('avatar')) {
            $data['avatar'] = $request->file('avatar')->store('reviews', 'public');
        } else {
            $data['avatar'] = $this->generateDefaultAvatar($data['name']);
        }

        if (empty($data['review_date'])) {
            $data['review_date'] = now()->toDateString();
        }

        $review = Review::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Review created successfully.',
            'data' => $review,
        ], 201);
    }

    public function update(UpdateReviewRequest $request, Review $review)
    {
        $data = $request->validated();

        if ($request->hasFile('avatar')) {
            if ($review->avatar && Storage::disk('public')->exists($review->avatar)) {
                Storage::disk('public')->delete($review->avatar);
            }
            $data['avatar'] = $request->file('avatar')->store('reviews', 'public');
        } elseif (isset($data['name']) && (!$review->avatar || str_starts_with($review->avatar, 'http'))) {
            $data['avatar'] = $this->generateDefaultAvatar($data['name']);
        }

        $review->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Review updated successfully.',
            'data' => $review->fresh(),
        ]);
    }

    public function destroy(Review $review)
    {
        if ($review->avatar && Storage::disk('public')->exists($review->avatar)) {
            Storage::disk('public')->delete($review->avatar);
        }

        $review->delete();

        return response()->json([
            'success' => true,
            'message' => 'Review deleted successfully.',
        ]);
    }
    // testst
}