import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000/api";

function App() {
    const [tabla, setTabla] = useState("categorias");
    const [data, setData] = useState([]);
    const [form, setForm] = useState({});
    const [editId, setEditId] = useState(null);

    // Obtener datos
    const getData = async () => {
        try {
            const res = await axios.get(`${API}/${tabla}`);
            setData(res.data);
        } catch (error) {
            console.error("Error:", error);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                await getData();
            } catch (error) {
                console.error("Error en useEffect:", error);
            }
        };

        fetchData();
    }, [tabla]);
    // Manejar inputs
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // Crear o actualizar
    const save = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                await axios.put(`${API}/${tabla}/${editId}`, form);
            } else {
                await axios.post(`${API}/${tabla}`, form);
            }

            setForm({});
            setEditId(null);
            getData();
        } catch (error) {
            console.error("Error guardando:", error);
        }
    };

    // Eliminar (soft delete)
    const remove = async (id) => {
        try {
            await axios.delete(`${API}/${tabla}/${id}`);
            getData();
        } catch (error) {
            console.error("Error eliminando:", error);
        }
    };

    // Editar
    const edit = (item) => {
        setForm(item);
        setEditId(item.id);
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>CRUD CON REACT + LARAVEL 🔥</h1>

            {/* SELECT TABLA */}
            <select onChange={(e) => setTabla(e.target.value)} value={tabla}>
                <option value="categorias">Categorias</option>
                <option value="marcas">Marcas</option>
                <option value="proveedores">Proveedores</option>
                <option value="productos">Productos</option>
            </select>

            <hr />

            {/* FORMULARIO */}
            <form onSubmit={save}>
                <input
                    name="nombre"
                    placeholder="Nombre"
                    value={form.nombre || ""}
                    onChange={handleChange}
                />

                {tabla === "proveedores" && (
                    <input
                        name="telefono"
                        placeholder="Telefono"
                        value={form.telefono || ""}
                        onChange={handleChange}
                    />
                )}

                {tabla === "productos" && (
                    <>
                        <input
                            name="precio"
                            placeholder="Precio"
                            value={form.precio || ""}
                            onChange={handleChange}
                        />
                        <input
                            name="categoria_id"
                            placeholder="Categoria ID"
                            value={form.categoria_id || ""}
                            onChange={handleChange}
                        />
                        <input
                            name="marca_id"
                            placeholder="Marca ID"
                            value={form.marca_id || ""}
                            onChange={handleChange}
                        />
                        <input
                            name="proveedor_id"
                            placeholder="Proveedor ID"
                            value={form.proveedor_id || ""}
                            onChange={handleChange}
                        />
                    </>
                )}

                <button type="submit">
                    {editId ? "Actualizar" : "Crear"}
                </button>
            </form>

            <hr />

            {/* LISTADO */}
            {data.length === 0 ? (
                <p>No hay datos</p>
            ) : (
                data.map((item) => (
                    <div key={item.id} style={{ marginBottom: 10 }}>
                        <pre>{JSON.stringify(item, null, 2)}</pre>

                        <button onClick={() => edit(item)}>Editar</button>
                        <button onClick={() => remove(item.id)}>Eliminar</button>
                    </div>
                ))
            )}
        </div>
    );
}

export default App;
