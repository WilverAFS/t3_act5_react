// src/components/ListaTareas.jsx
function ListaTareas() {
  const tareas = ["Estudiar React", "Hacer ejercicio", "Leer un libro"];

  return (
    <ul>
      {tareas.map((tarea, index) => (
        <li key={index}>{tarea}</li>
      ))}
    </ul>
  );
}
export default ListaTareas;
