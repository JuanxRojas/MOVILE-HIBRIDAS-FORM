import { useEffect, useState } from "react";
import FormularioUsuario from "../components/formularioUsuario";
import ListaUsuarios from "../components/listaUsuarios";
import "../styles/App.css";

function App() {

  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    console.log("la lista de usuarios de modifico", usuarios);
  }, [usuarios]);

  const agregarUsuario = (usuario) => {
    setUsuarios([...usuarios, usuario]);
    alert("Usuario agregado correctamente");
  };

  const eliminarUsuario = (indice) => {
    setUsuarios(usuarios.filter((_, index) => index !== indice));
    alert("Usuario eliminado correctamente");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-8">

      <div className="mx-auto w-full max-w-5xl">

        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Registro de Usuarios
          </h1>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Administra y registra usuarios desde una interfaz sencilla
          </p>
        </header>
        <FormularioUsuario
          agregarUsuario={agregarUsuario}
        />

        <ListaUsuarios
          usuarios={usuarios}
          eliminarUsuario={eliminarUsuario}
        />
      </div>

    </div>
  );

}
export default App;


