import { useEffect, useState } from "react"
import { createProducto, deleteProducto, getProductos, updateProducto } from "../hooks/UsegestProductos";
import Swal from "sweetalert2";

const GestorProductos = () =>{



const [productos, setProductos] = useState([]);
const [form, setForm] = useState({nombre: '', precio: '', categoria: ''});
const [editandoId, setEditandoId] = useState(null);

useEffect(() =>{
cargarProductos();



}, []);

const cargarProductos = async () =>{
const res = await getProductos();
setProductos(res.data);

};

const handleChange = (e) =>{
setForm({...form, [e.target.name]: e.target.value});



    
};

const handleSubmit = async (e) =>{
e.preventDefault();
if(!form.nombre || !form.precio || !form.categoria){
return Swal.fire('Error', 'Complete todo los campos', 'error');


}

if(editandoId){
await updateProducto(editandoId, form);
Swal.fire('Actualizado', 'Producto actuaizado correctamente', 'success');

}else{
await createProducto(form);
Swal.fire('Creado', 'Producto creado correctamente', 'success');

}

setForm({nombre: '', precio: '', categoria: ''});
setEditandoId(null);
cargarProductos();

};

const handleEditar = (producto) =>{
setForm({nombre: producto.nombre, precio: producto.precio, categoria: producto.categoria});

setEditandoId(producto.id);

};

const handleEliminar = (id) =>{
Swal.fire({
title: 'Estas seguro',
text: 'No podras revertir esto!',
icon: 'warning',
showCancelButton: true,
confirmButtonText: 'Si, eliminarlo',

}).then(async (result) =>{
if(!result.isConfirmed){
await deleteProducto(id);
Swal.fire('Eliminado', 'Producto eliminado', 'success');
cargarProductos();
}


});




};







return(
<div>
<h1 className="text-2x1 font-bold text-center text-blackc-700">Gestor de productos</h1>
<div className="container mt-5">
<h2>{editandoId ? 'Editar Producto' : 'Agregar Producto'}</h2>
<form> 
<input type="text" className="form-control border-gray" name="nombre" placeholder="Nombre" />

<input type="text" className="form-control border-gray" name="precio" placeholder="Precio" />

<input type="text" className="form-control border-gray" name="categoria" placeholder="Categoria"/>

<button type="submit">{editandoId ? 'Actualizar' : 'Crear'}</button>

</form>

<h3 className="text-2x1 font-bold">Lista de productos</h3>

<table border="1" cellPadding="8">
<thead>
<tr>
<th>Nombre</th>
<th>Precio</th>
<th>Categoria</th>
<th>Accciones</th>

</tr>

</thead>
<tbody>
{productos.map((producto) =>(
<tr key={producto.id}>
<td>{producto.nombre}</td>
<td>{producto.precio}</td>
<td>{producto.categoria}</td>

<button type="submit" className="btn btn-secondary" onClick={() => handleEditar(producto)}>Editar</button>
<button type="submit" className="btn btn-secondary" onClick={() => handleEliminar(producto.id)}>Eliminar</button>

</tr>




))}
{productos.length === 0 && (
<tr>
<td colSpan="4">No hay productos</td>


</tr>




)}

</tbody>

</table>

</div>







</div>








);

    
};

export default GestorProductos