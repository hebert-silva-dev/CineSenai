import { useEffect, useState } from "react";
import "./Home.css";
import { FilmeCard } from "../components/FilmeCard";
import { api } from "../services/api";
import { Link } from "react-router-dom";

const GENERO_LABELS = {
  ANIME: "Anime",
  COMEDIA: "Comédia",
  DRAMA: "Drama",
  TERROR: "Terror",
  ROMANCE: "Romance",
  FICCAO_CIENTIFICA: "Ficção Científica",
  ANIMACAO: "Animação",
  DOCUMENTARIO: "Documentário",
  SUSPENSE: "Suspense",
  DORAMA: "Dorama",
  ESPORTE: "Esporte",
  CULT: "Cult",
  AVENTURA: "Aventura",
  MUSICAL: "Musical",
};

export const Home = () => {
  const [search, setSeach] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  const [filmes, setFilmes] = useState([]);
  const carregarFilmes = async () => {
    setLoading(true);
    setErro("");

    try {
      const data = await api.filmes.listar();
      setFilmes(data);
    } catch (err) {
      setErro("Erro ao carregar catálogo de filmes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarFilmes();
  }, []);

  const featuredMovies = filmes.slice(0, 5);
  const featuredMovie = featuredMovies[activeIndex];

  const filteredFilmes = filmes.filter((filme) => {
    const matchesSearch =
      filme.titulo.toLowerCase().includes(search.toLowerCase()) ||
      (filme.descricao &&
        filme.descricao.toLowerCase().includes(search.toLowerCase()));

    const matcheGenre =
      selectedGenre === "" || filme.genero === setSelectedGenre;

    return matchesSearch && matcheGenre;
  });
  return (
    <div className="container">
      <div>
        {featuredMovie && (
          <div
            className="featured-banner"
            key={featuredMovie.id}
            style={{
              backgroundImage: featuredMovie.urlPoster
                ? `url(${featuredMovie.urlPoster})`
                : `none`,
            }}
          >
            <div className="featured-content">
              <span className="badge badge-primary featured-badge">
                Em destaque
              </span>
              <h1 className="featured-title">{featuredMovie.titulo}</h1>
              <p className="featured-desc">
                {featuredMovie.descricao
                  ? featuredMovie.descricao.substring(0, 180) + ".."
                  : "Sem descrição disponível."}
              </p>

              <div className="featured-actions">
                <span className="featured-meta">
                  <strong>Durção: </strong>
                  {featuredMovie.duracaoMinutos} min
                </span>

                <span className="badge badge-success">
                  {GENERO_LABELS[featuredMovie.genero] || featuredMovie.genero}
                </span>

                <Link
                  to={`/sessoes?filmeId=${featuredMovie.id}`}
                  className="btn btn-primary featured-cta"
                >
                  Ver Sessoções
                </Link>
              </div>
            </div>

            {featuredMovies.length > 1 && (
              <div className="featured-dots">
                {featuredMovies.map((filme, index) => (
                  <button
                    key={filme.id}
                    type="button"
                    className={
                      "featured-dot" +
                      (index === activeIndex ? "featured-dot--active" : "")
                    }
                    aria-label={`Mostrar destaque ${filme.titulo}`}
                    onClick={() => setActiveIndex(index)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <div className="page-header catalog-header">
        <h2 className="catalog-title">Nosso Catálogo</h2>

        <div className="catalog-filters">
          <div className="filter-search">
            <input
              type="text"
              className="form-control"
              placeholder="Pesquisar filmes por Titulo ou Descrição..."
              value={search}
              onChange={(e) => setSeach(e.target.value)}
            />
          </div>

          <div className="filter-genre">
            <select
              className="form-control"
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
            >
              <option value="">Todos os Generos</option>
              {Object.entries(GENERO_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>

            {(search !== "" || selectedGenre !== "") && (
              <button
                className="btn btn-secundary"
                onClick={() => {
                  setSeach("");
                  setSelectedGenre("");
                }}
              >
                Limpar
              </button>
            )}
          </div>
        </div>
      </div>

      <p>
        {filteredFilmes.length}{" "}
        {filteredFilmes.length === 1 ? "filme" : "filmes"} em cartaz.
      </p>

      {loading ? (
        <div className="home-loading">Carregando filmes...</div>
      ) : erro ? (
        <div className="glass home-empty">
          <h3 className="home-empty-title">Ops!</h3>
          <p className="home-empty-text">{erro}</p>
          <button className="btn btn-primary" onClick={carregarFilmes}>
            Tentar de novo
          </button>
        </div>
      ) : filteredFilmes.length > 0 ? (
        <div className="movie-grid">
          {filteredFilmes.map((filme) => (
            <FilmeCard
              key={filme.id}
              titulo={filme.titulo}
              genero={GENERO_LABELS[filme.genero] || filme.genero}
              duracaoMinutos={filme.duracaoMinutos}
              urlPoster={filme.urlPoster}
              descricao={filme.descricao}
            />
          ))}
        </div>
      ) : (
        <div className="glass home-empty">
          <svg
            className="home-empty-icon"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
            />
          </svg>
          <h3 className="home-empty-title">Nunhum filme encontrado</h3>
          <p className="home-empty-text">
            Tente alterar os termos da busca ou selecionar outro gênero.
          </p>
        </div>
      )}
    </div>
  );
};
