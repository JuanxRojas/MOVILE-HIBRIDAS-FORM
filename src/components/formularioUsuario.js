import { useState } from "react";

function FormularioUsuario({ agregarUsuario }) {

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [edad, setEdad] = useState("");

  const [errores, setErrores] = useState({});

  const validarFormulario = () => {

    const nuevosErrores = {};

    if (!nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio";
    } else if (nombre.trim().length < 3) {
      nuevosErrores.nombre = "El nombre debe tener mínimo 3 caracteres";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre)) {
      nuevosErrores.nombre = "El nombre solo puede contener letras";
    }

    if (!apellido.trim()) {
      nuevosErrores.apellido = "El apellido es obligatorio";
    } else if (apellido.trim().length < 3) {
      nuevosErrores.apellido = "El apellido debe tener mínimo 3 caracteres";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(apellido)) {
      nuevosErrores.apellido = "El apellido solo puede contener letras";
    }

    if (!correo.trim()) {
      nuevosErrores.correo = "El correo es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      nuevosErrores.correo = "Ingresa un correo válido";
    }

    if (!telefono.trim()) {
      nuevosErrores.telefono = "El teléfono es obligatorio";
    } else if (!/^\d{7,10}$/.test(telefono)) {
      nuevosErrores.telefono = "Debe tener entre 7 y 10 números";
    }

    if (!edad) {
      nuevosErrores.edad = "La edad es obligatoria";
    } else if (Number(edad) < 18 || Number(edad) > 100) {
      nuevosErrores.edad = "La edad debe estar entre 18 y 100 años";
    }

    setErrores(nuevosErrores);

    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarSubmit = (e) => {

    e.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    const nuevoUsuario = {
      nombre: nombre.trim(),
      apellido: apellido.trim(),
      correo: correo.trim(),
      telefono,
      edad
    };

    agregarUsuario(nuevoUsuario);

    setNombre("");
    setApellido("");
    setCorreo("");
    setTelefono("");
    setEdad("");
    setErrores({});
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:p-8">

      <div className="mb-6">

        <h2 className="text-xl font-semibold text-white">
          Datos del usuario
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Completa todos los campos para registrar un nuevo usuario.
        </p>

      </div>

      <form
        onSubmit={manejarSubmit}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Nombre
          </label>

          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre"
            className={`w-full rounded-xl border bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 transition focus:ring-2 ${
              errores.nombre
                ? "border-red-500 focus:ring-red-500"
                : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500"
            }`}
          />

          {errores.nombre && (
            <p className="mt-2 text-sm text-red-400">
              {errores.nombre}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Apellido
          </label>

          <input
            type="text"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            placeholder="Apellido"
            className={`w-full rounded-xl border bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 transition focus:ring-2 ${
              errores.apellido
                ? "border-red-500 focus:ring-red-500"
                : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500"
            }`}
          />

          {errores.apellido && (
            <p className="mt-2 text-sm text-red-400">
              {errores.apellido}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Correo electrónico
          </label>

          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="juanito@gmail.com"
            className={`w-full rounded-xl border bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 transition focus:ring-2 ${
              errores.correo
                ? "border-red-500 focus:ring-red-500"
                : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500"
            }`}
          />

          {errores.correo && (
            <p className="mt-2 text-sm text-red-400">
              {errores.correo}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Teléfono
          </label>

          <input
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="3203525118"
            className={`w-full rounded-xl border bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 transition focus:ring-2 ${
              errores.telefono
                ? "border-red-500 focus:ring-red-500"
                : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500"
            }`}
          />

          {errores.telefono && (
            <p className="mt-2 text-sm text-red-400">
              {errores.telefono}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Edad
          </label>

          <input
            type="number"
            value={edad}
            onChange={(e) => setEdad(e.target.value)}
            placeholder="Edad"
            min="18"
            max="100"
            className={`w-full rounded-xl border bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 transition focus:ring-2 ${
              errores.edad
                ? "border-red-500 focus:ring-red-500"
                : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500"
            }`}
          />

          {errores.edad && (
            <p className="mt-2 text-sm text-red-400">
              {errores.edad}
            </p>
          )}
        </div>

        <div className="md:col-span-2">

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            + Registrar usuario
          </button>

        </div>

      </form>

    </section>
  );
}

export default FormularioUsuario;