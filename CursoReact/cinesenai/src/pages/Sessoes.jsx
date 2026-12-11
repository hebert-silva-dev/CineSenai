import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { formatarData, formatarPreco, formatarHora } from "../utils/formatar";
import "./Sessoes.css";

//Criação de componentes
export const Sessoes = () => {
  //Captura todas as variaveis que estao na rota http ex: .../sessoes?filmeId=1
  //variavel resposavel por guardar o id do filme filmeId=1
  const [searchParams] = useSearchParams();
  const filmeId = searchParams.get("filmeId");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  //Carregar dados da pagina
  const [sessoes, setSessoes] = useState([]);

  //Funcao que le da API
  const carregarSessoes = async () => {
    try {
      const data = await api.sessoes.listarPorFilmes(filmeId);
      setSessoes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarSessoes();
  }, [filmeId]);

  if (!filmeId)
    return (
      <p className="container">
        Escolha um filme no catálogo para ver as sessões.
      </p>
    );
  if (loading) return <p className="container">Carregando sessões...</p>;

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="sessoes-title">Sessões disponíveis</h2>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          Voltar
        </button>
      </div>

      {sessoes.length === 0 && (
        <div className="glass sessoes-empty">
          <h3>Nenhuma sessão disponível</h3>
        </div>
      )}

      <div className="sessoes-list">
        {sessoes.map((sessao) => (
          <Link
            key={sessao.id}
            to={`/reservas/nova/${sessao.id}`}
            className="sessao-link"
          >
            <div className="glass glass-hover sessao-card">
              <div className="sessao-card-left">
                <div>
                  <div className="sessao-horario">
                    {formatarHora(sessao.inicio)}
                  </div>
                  <div className="sessao-data">
                    {formatarData(sessao.inicio)}
                  </div>
                </div>
                <div className="sessao-sala">{sessao.sala.nome}</div>
              </div>
              <div className="sessao-preco">{formatarPreco(sessao.preco)}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sessoes;
