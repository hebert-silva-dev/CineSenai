import { NavBar } from "./components/NavBar";
import { Home } from "./pages/Home";
//import { Teste } from "./components/Teste";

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
