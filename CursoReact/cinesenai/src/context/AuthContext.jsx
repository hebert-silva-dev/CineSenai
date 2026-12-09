import { createContext , useState , useContext } from "react";

//Criar o contexto
const AuthContext = createContext();

//Criar um Provider
export const AuthProvider = ({ children }) => {
    //Dados do usuario, funcao de login e funcao de logout
    const salvo = localStorage.getItem('user');
    const [user , setUser] = useState( salvo ? JSON.parse(salvo) : null);

    const login = (dados) => {
        const usuario = { nome: dados.nome, cargo: dados.cargo };
        localStorage.setItem('token', dados.token);
        localStorage.setItem('user', JSON.stringify(usuario));
    
        setUser(usuario);
    }

    const logout = () => {
        localStorage.clear()
        setUser(null);
    };

    //return
    return(
        <AuthContext.Provider value={{ user , login , logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);