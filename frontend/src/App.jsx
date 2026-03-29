import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000/api";

function App() {
    const [tabla, setTabla] = useState("categorias");
    const [data, setData] = useState([]);
    const [form, setForm] = useState({});
    const [editId, setEditId] = useState(null);
    const [mensaje, setMensaje] = useState(""); // Mensajes de éxito/error

    // Obtener datos (solo activos)
    const getData = async () => {
        try {
            const res = await axios.get(`${API}/${tabla}`);
            // Filtrar registros que no estén eliminados
            const activos = res.data.filter((item) => !item.eliminado_en);
            setData(activos);
        } catch (error) {
            console.error("Error obteniendo datos:", error);
            setMensaje("Error al cargar los datos");
        }
    };

    useEffect(() => {
        getData();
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
                const res = await axios.put(`${API}/${tabla}/${editId}`, form);
                setMensaje("Registro actualizado correctamente");
                console.log("Actualizado:", res.data);
            } else {
                const res = await axios.post(`${API}/${tabla}`, form);
                setMensaje("Registro creado correctamente");
                console.log("Creado:", res.data);
            }
            setForm({});
            setEditId(null);
            await getData();
        } catch (error) {
            console.error("Error guardando:", error.response?.data || error.message);
            setMensaje("Error al guardar el registro");
        }
    };

    // Eliminar (soft delete)
    const remove = async (id) => {
        if (!window.confirm("¿Seguro que quieres eliminar este registro?")) return;

        try {
            await axios.delete(`${API}/${tabla}/${id}`);
            setMensaje("Registro eliminado correctamente");
            await getData();
        } catch (error) {
            console.error("Error eliminando:", error);
            setMensaje("Error al eliminar el registro");
        }
    };

    // Editar
    const edit = (item) => {
        setForm(item);
        setEditId(item.id);
        setMensaje("");
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>CRUD CON REACT + LARAVEL</h1>

            {/* Mensaje */}
            {mensaje && <p style={{ color: "green" }}>{mensaje}</p>}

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

                <button type="submit">{editId ? "Actualizar" : "Crear"}</button>
            </form>

            <hr />

            {/* LISTADO */}
            {data.length === 0 ? (
                <p>No hay datos</p>
            ) : (
                data.map((item) => (
                    <div key={item.id} style={{ marginBottom: 10, border: "1px solid #ccc", padding: 10 }}>
                        <pre>{JSON.stringify(item, null, 2)}</pre>
                        <button onClick={() => edit(item)}>Editar</button>{" "}
                        <button onClick={() => remove(item.id)}>Eliminar</button>
                    </div>
                ))
            )}
        </div>
    );
}

export default App;
