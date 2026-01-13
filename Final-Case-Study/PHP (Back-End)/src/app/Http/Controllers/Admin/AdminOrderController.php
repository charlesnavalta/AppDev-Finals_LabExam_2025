<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class AdminOrderController extends Controller
{
    /**
     * Display a listing of all customer orders.
     * GET /api/admin/orders
     */
    public function index()
    {
        try {
            // Fetch all orders, ordered by newest first (DESC)
            $orders = Order::with('user:id,name,email') // Get basic user info
                           ->orderBy('created_at', 'desc')
                           ->paginate(15); // Use pagination for performance

            // Return the paginated orders
            return response()->json(['orders' => $orders], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to fetch orders.', 
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Display a single order with full details (items, products).
     * GET /api/admin/orders/{id}
     */
    public function show($id)
    {
        // Find the specific order with its items and the associated products
        $order = Order::with(['user:id,name,email', 'orderItems.product'])
                        ->find($id);

        if (!$order) {
            return response()->json(['message' => 'Order not found.'], 404);
        }

        // Optional: Apply Smart Image Logic to products inside orderItems here if needed.
        
        return response()->json(['order' => $order], 200);
    }

    // You would add update methods here later (e.g., updateStatus)
}