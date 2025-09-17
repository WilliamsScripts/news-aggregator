<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\UserSettings;

class UserController extends Controller
{
    public function index()
    {
        $userSettings = UserSettings::where('user_id', auth()->user()->id)->firstOrFail();
        return response()->json($userSettings);
    }

    public function update(Request $request)
    {
        $request->validate([
            'categories' => 'array',
            'sources' => 'array',
            'authors' => 'array',
        ]);

        $userSettings = UserSettings::firstOrCreate(['user_id' => auth()->user()->id]);
        $userSettings->update($request->all());
        return response()->json($userSettings);
    }
}
