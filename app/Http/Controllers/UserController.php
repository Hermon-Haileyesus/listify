<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class UserController extends Controller
{
    // Show Register/Create Form
    public function create()
    {
        return Inertia::render('users/register');
    }

    // Create New User
    public function store(Request $request)
    {
        $formFields = $request->validate([
            'name' => ['required', 'min:3'],
            'email' => ['required', 'email', Rule::unique('users', 'email')],
            'password' => 'required|confirmed|min:6'
        ]);

        // Hash Password
        $formFields['password'] = bcrypt($formFields['password']);

        // Create User
        $user = User::create($formFields);

        // Login
        Auth::login($user);

        return redirect('/')->with('message', 'User created and logged in');
    }

    // Show Edit Account Form
    public function edit()
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        return Inertia::render('users/edit', [
            'user' => $user,
        ]);
    }


    // Update Account
    public function update(Request $request)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        $formFields = $request->validate([
            'name' => ['required', 'min:3'],

            'email' => [
                'required',
                'email',
                Rule::unique('users', 'email')->ignore($user->id),
            ],

            'password' => [
                'nullable',
                'confirmed',
                'min:6',
            ],
        ]);

        // Only update password if user entered a new one
        if (!empty($formFields['password'])) {
            $formFields['password'] = bcrypt($formFields['password']);
        } else {
            unset($formFields['password']);
        }

        $user->update($formFields);

        return redirect('/account/edit')
            ->with('message',  'accountUpdated');
    }


    // Delete Account
    public function destroy(Request $request)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        // Delete user's product images from Supabase Storage
        foreach ($user->products as $product) {
            if ($product->image) {
                Storage::disk('s3')->delete($product->image);
            }
        }

        // Logout first
        Auth::logout();

        // Delete account
        $user->delete();

        // Destroy session
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/')
            ->with('message', 'accountDeleted');
    }

    // Logout User
    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/')->with('message', 'loggedOut');
    }

    // Show Login Form
    public function login()
    {
        return Inertia::render('users/login');
    }

    // Authenticate User
    public function authenticate(Request $request)
    {
        $formFields = $request->validate([
            'email' => ['required', 'email'],
            'password' => 'required'
        ]);

        if (Auth::attempt($formFields)) {
            $request->session()->regenerate();

            return redirect('/')->with('message', 'loggedIn');
        }

        return back()->withErrors(['email' => 'Invalid Credentials'])->onlyInput('email');
    }
}
