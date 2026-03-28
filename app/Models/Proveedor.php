<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Proveedor extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'nombre',
        'precio',
        'categoria_id',
        'marca_id',
        'proveedor_id',
        'telefono'
    ];
}
