<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;

class ProductController extends Controller
{
    // Create the public Supabase image URL
    private function imageUrl(?string $image): ?string
    {
        if (!$image) {
            return null;
        }

        return rtrim(config('services.supabase.url'), '/')
            . '/storage/v1/object/public/'
            . config('services.supabase.bucket')
            . '/'
            . $image;
    }

    // Show all products
    public function index()
    {
        $products = Product::latest()
            ->filter(request(['tag', 'search']))
            ->paginate(3)
            ->withQueryString();

        $products->through(function ($product) {
            $product->image_url = $this->imageUrl($product->image);

            return $product;
        });

        return Inertia::render('products/index', [
            'products' => $products,
        ]);
    }

    // Show single product
    public function show(Product $product)
    {
        $product->image_url = $this->imageUrl($product->image);

        return Inertia::render('products/show', [
            'product' => $product,
        ]);
    }

    // Show create form
    public function create()
    {
        return Inertia::render('products/create');
    }

    // Store product data
    public function store(Request $request)
    {
        $formFields = $request->validate([
            'title' => 'required',
            'company' => ['required', 'unique:products,company'],
            'location' => 'required',
            'website' => 'required',
            'tags' => 'required',
            'description' => 'required',
            'image' => ['nullable', 'image', 'max:2048'],
        ]);

        // Upload image to Supabase Storage
        // Only the storage path is saved in the database.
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

        $product->image_url = $this->imageUrl($product->image);

        return Inertia::render('products/edit', [
            'product' => $product,
        ]);
    }

    // Update product
    public function update(Product $product, Request $request)
    {
        if ($product->user_id != Auth::id()) {
            abort(403, 'Unauthorized Action');
        }

        $formFields = $request->validate([
            'title' => 'required',
            'company' => 'required',
            'location' => 'required',
            'website' => 'required',
            'tags' => 'required',
            'description' => 'required',
            'image' => ['nullable', 'image', 'max:2048'],
        ]);

        // Replace old image if a new image was uploaded
        if ($request->hasFile('image')) {

            // Delete old image from Supabase
            if ($product->image) {
                Storage::disk('s3')->delete($product->image);
            }

            // Upload new image to Supabase
            // Only the path is saved in the database.
            $formFields['image'] = $request->file('image')
                ->store('images', 's3');
        }

        $product->update($formFields);

        return redirect()
            ->route('products.manage')
            ->with('message', 'productUpdated');
    }

    // Delete product
    public function destroy(Product $product)
    {
        // Make sure logged-in user owns the product
        if ($product->user_id != Auth::id()) {
            abort(403, 'Unauthorized Action');
        }

        // Delete image from Supabase Storage
        if ($product->image) {
            Storage::disk('s3')->delete($product->image);
        }

        // Delete product from database
        $product->delete();

        return redirect()
            ->route('products.manage')
            ->with('message', 'productDeleted');
    }

    // Manage products
    public function manage()
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        $products = $user->products()
            ->latest()
            ->get();

        $products->each(function ($product) {
            $product->image_url = $this->imageUrl($product->image);
        });

        return Inertia::render('products/manage', [
            'products' => $products,
        ]);
    }
}
