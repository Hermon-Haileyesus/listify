<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProductController extends Controller
{
    // Show all products
    public function index()
    {
        $products = Product::latest()
            ->filter(request(['tag', 'search']))
            ->paginate(3)
            ->withQueryString();

        return Inertia::render('products/index', [
            'products' => $products,
        ]);
    }

    // Show single product
    public function show(Product $product)
    {
        $product->load('user');
        return Inertia::render('products/show', [
            'product' => $product,
        ]);
    }

    // Show create form
    public function create()
    {
        return Inertia::render('products/create');
    }

    // Store product
    public function store(Request $request)
    {
        $formFields = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'price' => ['required', 'numeric', 'min:0'],
            'category' => ['required', 'string', 'max:255'],
            'condition' => ['required', 'string', 'max:255'],
            'location' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'image' => ['nullable', 'image', 'max:5120'],
        ]);

        // Upload image to Supabase Storage
        // Only the path is stored in the database.
        if ($request->hasFile('image')) {
            $formFields['image'] = $request->file('image')
                ->store('images', 's3');
        }

        $formFields['user_id'] = Auth::id();

        Product::create($formFields);

        return redirect()
            ->route('products.manage')
            ->with('message', 'productCreated');
    }

    // Show edit form
    public function edit(Product $product)
    {
        if ($product->user_id != Auth::id()) {
            abort(403, 'Unauthorized Action');
        }

        return Inertia::render('products/edit', [
            'product' => $product,
        ]);
    }

    // Update product
    public function update(Product $product, Request $request)
    {
        // Make sure the logged-in user owns the product
        if ($product->user_id != Auth::id()) {
            abort(403, 'Unauthorized Action');
        }

        $formFields = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'price' => ['required', 'numeric', 'min:0'],
            'category' => ['required', 'string', 'max:255'],
            'condition' => ['required', 'string', 'max:255'],
            'location' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'image' => ['nullable', 'image', 'max:2048'],
        ]);

        // Remove image
        if ($request->boolean('remove_image')) {

            if (
                $product->image &&
                Storage::disk('s3')->exists($product->image)
            ) {
                Storage::disk('s3')->delete($product->image);
            }

            $formFields['image'] = null;
        }

        //Upload new image

        elseif ($request->hasFile('image')) {

            // Delete old image from Supabase
            if (
                $product->image &&
                Storage::disk('s3')->exists($product->image)
            ) {
                Storage::disk('s3')->delete($product->image);
            }

            // Upload new image to Supabase
            $formFields['image'] = $request->file('image')
                ->store('images', 's3');
        } else {
            unset($formFields['image']);
        }

        // remove_image is only used for the request logic,
        // it should not be stored in the products table.
        unset($formFields['remove_image']);

        $product->update($formFields);

        return redirect()
            ->route('products.manage')
            ->with('message', 'productUpdated');
    }

    // Delete product
    public function destroy(Product $product)
    {
        // Make sure the logged-in user owns the product
        if ($product->user_id != Auth::id()) {
            abort(403, 'Unauthorized Action');
        }

        // Delete image from Supabase
        if (
            $product->image &&
            Storage::disk('s3')->exists($product->image)
        ) {
            Storage::disk('s3')->delete($product->image);
        }

        // Delete product from database
        $product->delete();

        return redirect()
            ->route('products.manage')
            ->with('message', 'productDeleted');
    }

    // Manage products belonging to the logged-in user
    public function manage()
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        return Inertia::render('products/manage', [
            'products' => $user->products()
                ->latest()
                ->get(),
        ]);
    }
}
