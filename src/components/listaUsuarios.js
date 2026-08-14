function ListaUsuarios({ usuarios, eliminarUsuario }) {

  return (
    <section className="mt-8">

      <div className="mb-5 flex items-center justify-between">

        <div>
          <h2 className="text-xl font-semibold text-white">
            Usuarios registrados
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {usuarios.length} usuario(s) registrado(s)
          </p>
        </div>

      </div>

      {usuarios.length === 0 ? (

        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 p-10 text-center">

          <p className="text-slate-400">
            Todavía no hay usuarios registrados.
          </p>

        </div>

      ) : (

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          {usuarios.map((usuario, index) => (

            <div
              key={index}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg transition hover:border-slate-700"
            >

              <div className="flex items-start justify-between gap-4">

                <div>

                  <h3 className="text-lg font-semibold text-white">
                    {usuario.nombre} {usuario.apellido}
                  </h3>

                  <p className="mt-1 break-all text-sm text-slate-400">
                    {usuario.correo}
                  </p>

                </div>

                <button
                  onClick={() => eliminarUsuario(index)}
                  className="rounded-lg border border-red-900/50 bg-red-950/40 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-900/40 hover:text-red-300"
                >
                  Eliminar
                </button>

              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-800 pt-4">

                <div>
                  <p className="text-xs text-slate-500">
                    Teléfono
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    {usuario.telefono}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Edad
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    {usuario.edad} años
                  </p>
                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </section>
  );
}

export default ListaUsuarios;