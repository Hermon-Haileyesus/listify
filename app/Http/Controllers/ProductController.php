<?php
namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;


class ProductController extends Controller
{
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
    //show single listing
    public  function show(Product $product)
    {
        return Inertia::render('products/show', [
            'product' => $product
        ]);
    }
    //show create form
    public  function create()
    {
        return Inertia::render('products/create');
    }
    //store listing data
    public  function store(Request $request)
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
        if ($request->hasFile('image')) {
            $image = $request->file('image'); //php artisan storage:link TO allow public access to storage folder
            $formFields['image'] = $image->storeAs('images', $image->getClientOriginalName(), 'public');
        }
        $formFields['user_id'] = Auth::id();
        Product::create($formFields);
        return redirect()->route('products.manage')->with('message', 'productCreated');
    }

    //Show Edit Form
    public function edit(Product $product){
       // dd($product->title);
       if ($product->user_id != Auth::id()) {
        abort(403, 'Unauthorized Action'); }
        return Inertia::render('products/edit', ['product'=>$product]);
    }

    //Update Product
    public function update(Product $product, Request $request){
        if ($product->user_id != Auth::id()) {
        abort(403, 'Unauthorized Action');}

        $formFields = $request->validate([
            'title' => 'required',
            'company' => 'required',
            'location' => 'required',
            'website' => 'required',
            'tags' => 'required',
            'description' => 'required',
            'image' => ['nullable', 'image', 'max:2048']
        ]);
        if ($request->hasFile('image')) {
            if($product->image && Storage::disk('public')->exists($product->image)) {
            Storage::disk('public')->delete($product->image);}
            $formFields['image'] = $request->file('image')->storeAs('images', $request->file('image')->getClientOriginalName(), 'public');
        }
        $product->update($formFields);
        return redirect()->route('products.manage')->with('message', 'productUpdated');
    }

    //Delete Product
    public function destroy(Product $product) {
        // Make sure logged in user is owner
        if($product->user_id != Auth::id()) {
            abort(403, 'Unauthorized Action');
        }

        if($product->image && Storage::disk('public')->exists($product->image)) {
            Storage::disk('public')->delete($product->image);
        }
        $product->delete();
        return redirect()->route('products.manage')->with('message', 'productDeleted');
    }
     // Manage Products
    public function manage() {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        return Inertia::render('products/manage', ['products' => $user->products()->latest()->get()]);
    }
}
