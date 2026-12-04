import { NavBar } from "./components/NavBar";
import { BrowserRouter , Routes , Route} from "react-router-dom";
import { Rodape } from "./components/Rodape";
import { Home } from "./pages/Home";
import { DetalheFilme } from "./pages/DetalheFilme";
import { Login } from "./pages/Login";
import { Sessoes } from "./pages/Sessoes";
//import { Teste } from "./components/Teste";

function App() {
  return (
    <BrowserRouter>

      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sessoes" element={<Sessoes />} />
        <Route path="/login" element={<Login />} />
        <Route path="/filmes/:id" element={<DetalheFilme />} />
        <Route path="*" element={<Home />} />
        
      </Routes>

      <Rodape />

    </BrowserRouter>
  );
}

export default App;
