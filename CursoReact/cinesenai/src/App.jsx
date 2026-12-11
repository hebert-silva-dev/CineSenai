import { NavBar } from "./components/NavBar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Rodape } from "./components/Rodape";
import { Home } from "./pages/Home";
import { DetalheFilme } from "./pages/DetalheFilme";
import { Login } from "./pages/Login";
import { Sessoes } from "./pages/Sessoes";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { ReservaAssentos } from "./pages/ReservaAssentos";
import { MinhasReservas } from "./pages/MinhasReservas"
//import { Teste } from "./components/Teste";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NavBar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sessoes" element={<Sessoes />} />
          <Route path="/login" element={<Login />} />
          <Route path="/filmes/:id" element={<DetalheFilme />} />
          <Route path="/minhas-reservas" element={<ProtectedRoute><h1 className="container">Em breve</h1></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute somenteAdmin><h1 className="container">Em breve</h1></ProtectedRoute>} />
          <Route path="/minhas-reservas"  element={<ProtectedRoute> <MinhasReservas /> </ProtectedRoute>}/>
          <Route path="/reservas/nova/:sessaoId" element={<ProtectedRoute> <ReservaAssentos /> </ProtectedRoute>} />
          <Route path="*" element={<Home />} />
        </Routes>

        <Rodape />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
