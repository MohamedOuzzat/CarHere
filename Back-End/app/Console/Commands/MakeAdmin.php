<?php

namespace App\Console\Commands;

use App\Models\Role;
use App\Models\User;
use Illuminate\Console\Command;

class MakeAdmin extends Command
{
    protected $signature = 'make:admin {email} {--name=Admin} {--password= : Defaults to env ADMIN_PASSWORD, else prompted}';
    protected $description = 'Create or promote an admin user (creates the Admin role if missing)';

    public function handle(): int
    {
        $password = $this->option('password') ?: env('ADMIN_PASSWORD') ?: $this->secret('Password (min 8 chars)');
        if (!$password || strlen($password) < 8) {
            $this->error('Password must be at least 8 characters.');
            return self::FAILURE;
        }

        $role = Role::firstOrCreate(['name' => 'Admin']);

        $user = User::firstOrNew(['email' => $this->argument('email')]);
        $user->name = $user->exists ? $user->name : $this->option('name');
        $user->password = $password; // hashed by the model cast
        $user->role_id = $role->id;
        $user->email_verified_at = now();
        $user->save();

        $this->info("Admin ready: {$user->email}");
        return self::SUCCESS;
    }
}
