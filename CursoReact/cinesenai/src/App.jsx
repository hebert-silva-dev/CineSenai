import { NavBar } from "./components/NavBar";
import { Home } from "./pages/Home";

function App() {
  return (
    <>
      {/*Criação da Pagina inicial*/}

      <NavBar /> {/*Barra de navegação*/}
      <Home /> {/*Rederização da Home*/}
    </>
  );  
}

export default App;
