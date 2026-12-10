import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../services/api"
import { formatarData , formatarHora , formatarPreco } from "../utils/formatar";
import { agruparPorFileira } from "../utils/assentos";
import "./ReservaAssentos.css";

export const ReservaAssentos = () => {
  const { sessaoId } = useParams();
  const navigate = useNavigate();

  const [sessao, setSessao] = useState(null);
  const [assentos, setAssentos] = useState([]);
  
  const [selecionados , setSelecionados] = useState([]);

  const clicarAssento = (assentos) => {
    if (selecionados.includes(assentos.id)) {
        setSelecionados(selecionados.filter((id) => id !== assentos.id));
    } else{
        setSelecionados([ ...selecionados , assentos.id ]);
    }
  };

  const classeDoAssento = (assento) => {
    if (!assento.disponivel) return "seat occupied";
    if (selecionados.includes(assento.id)) return "seat selected";
    return "set available";
  }

  const carregar = async () => {
    try {
      setSessao(await api.sessoes.buscarPorId(sessaoId));
      setAssentos(await api.sessoes.listarAssentos(sessaoId));
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    carregar();
  }, [sessaoId]);

  if (!sessao) return <p className="container">Carregando...</p>;

  const fileiras = agruparPorFileira(assentos);

  return (
    <div className="container">
      <div className="glass sessao-info-bar">
        <div className="sessao-thumb">
          <img src={sessao.filme.urlPoster} alt="" />
        </div>
        <div className="sessao-info">
          <h2 className="sessao-film-title">{sessao.filme.titulo}</h2>
          <div className="sessao-meta">
            <span><strong>Sala:</strong> {sessao.sala.nome}</span>
            <span><strong>Data:</strong> {formatarData(sessao.inicio)}</span>
            <span><strong>Horário:</strong> {formatarHora(sessao.inicio)}</span>
            <span><strong>Ingresso:</strong> {formatarPreco(sessao.preco)}</span>
          </div>
        </div>
        <button onClick={() => navigate(-1)} className="btn btn-secondary sessao-back-btn">Voltar</button>
      </div>

      <div className="reserva-layout">
        <div className="glass seating-area">
          <h3 className="seating-title">Escolha suas Poltronas</h3>
          <div className="screen">TELA</div>

          <div className="seating-chart-container">
            {fileiras.map((grupo) => (
              <div key={grupo.fileira} className="seating-row">
                <span className="row-label">{grupo.fileira}</span>
                {grupo.assentos.map((assento) => (
                  <button
                    key={assento.id}
                    className={classeDoAssento(assento)}
                    onClick={() => clicarAssento(assento)}
                    disabled={!assento.disponivel}
                  >
                    {assento.numero}
                  </button>
                ))}
                <span className="row-label">{grupo.fileira}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 📋 o resumo do passo 5 vai aqui */}
      </div>
    </div>
  );
};

export default ReservaAssentos;

