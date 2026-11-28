<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Pricing;
use Illuminate\Http\Request;
use Stripe\Checkout\Session as StripeSession;
use Stripe\Stripe;
use Stripe\Webhook;

class PaymentController extends Controller
{
    public function checkout(Request $request, $pricing = null)
{
    $pricingId = $pricing ?? $request->input('pricing_id');

    $request->merge(['pricing_id' => $pricingId]);

    $request->validate([
        'pricing_id' => 'required|exists:pricings,id',
    ]);

    $user = $request->user();
    $pricingModel = Pricing::with('service')->findOrFail($pricingId);

    $order = Order::create([
        'user_id' => $user->id,
        'pricing_id' => $pricingModel->id,
        'amount' => $pricingModel->price,
        'currency' => 'usd',
        'status' => 'pending',
    ]);


    Stripe::setApiKey(config('services.stripe.secret'));

    $unitAmount = (int) round($pricingModel->price * 100);

    $frontendUrl = config('services.stripe.frontend_url')
        ?? config('app.frontend_url')
        ?? env('FRONTEND_URL', 'http://localhost:5173');

    $session = StripeSession::create([
        'allowed_payment_method_types' => ['card'],
        'mode' => 'payment',
        'customer_email' => $user->email,
        'line_items' => [[
            'price_data' => [
                'currency' => 'usd',
                'product_data' => [
                    'name' => ($pricingModel->service->title ?? 'Service') . ' - ' . ($pricingModel->type ?? 'Plan'),
                ],
                'unit_amount' => $unitAmount,
            ],
            'quantity' => 1,
        ]],
        'metadata' => [
            'order_id' => (string) $order->id,
            'user_id' => (string) $user->id,
            'pricing_id' => (string) $pricingModel->id,
        ],
        'success_url' => $frontendUrl . '/payment/success?session_id={CHECKOUT_SESSION_ID}',
        'cancel_url' => $frontendUrl . '/payment/cancel?order_id=' . $order->id,
    ]);

    $order->update([
        'stripe_session_id' => $session->id,
    ]);

    return response()->json([
        'success' => true,
        'order_id' => $order->id,
        'url' => $session->url,
        'checkout_url' => $session->url,
    ]);
}
    public function webhook(Request $request)
    {
        try {
            $event = Webhook::constructEvent(
                $request->getContent(),
                $request->header('Stripe-Signature'),
                config('services.stripe.webhook_secret')
            );
        } catch (\Exception $e) {
            return response('Invalid signature', 400);
        }

        if ($event->type === 'checkout.session.completed') {
            $session = $event->data->object;

            Order::where('stripe_session_id', $session->id)
                ->orWhere('id', $session->metadata->order_id ?? null)
                ->update([
                    'status' => 'paid',
                    'stripe_session_id' => $session->id,
                    'stripe_payment_intent_id' => $session->payment_intent ?? null,
                ]);
        }

        return response('ok', 200);
    }
}