<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE roles DROP CONSTRAINT IF EXISTS roles_name_check');
            DB::statement("ALTER TABLE roles ADD CONSTRAINT roles_name_check CHECK (name IN ('Admin', 'Client', 'Seconde_Admin'))");
        } else {
            DB::statement("ALTER TABLE roles MODIFY COLUMN name ENUM('Admin', 'Client', 'Seconde_Admin') NOT NULL");
        }
        DB::table('roles')->updateOrInsert(['name' => 'Seconde_Admin'], ['name' => 'Seconde_Admin']);
    }

    public function down(): void
    {
        DB::table('roles')->where('name', 'Seconde_Admin')->delete();
        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE roles DROP CONSTRAINT IF EXISTS roles_name_check');
            DB::statement("ALTER TABLE roles ADD CONSTRAINT roles_name_check CHECK (name IN ('Admin', 'Client'))");
        } else {
            DB::statement("ALTER TABLE roles MODIFY COLUMN name ENUM('Admin', 'Client') NOT NULL");
        }
    }
};
