<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProveedoresSeeder extends Seeder {
    public function run(): void {
        DB::table('proveedores')->insert([
            ['nombre' => 'Distribuidora Centro', 'telefono' => '7777-7777', 'correo' => 'centro@email.com'],
            ['nombre' => 'Importadora Tech', 'telefono' => '8888-8888', 'correo' => 'tech@email.com'],
            ['nombre' => 'Proveedor Global', 'telefono' => '9999-9999', 'correo' => 'global@email.com']
        ]);
    }
}
