//Arquivo que contem as rotas para se comunicar com o backend

//Token
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Autorization: `Bearer ${token}` } : {};
};

//
const request = async (url, option = {}) => {
  const headers = {
    ...(option.body instanceof FormData
      ? {}
      : { "Content-Type": "application/json" }),
    ...getAuthHeaders(),
    ...option.headers,
  };

  const response = await fetch(url, { ...option, headers });

  if (response.status === 401 || response.status === 403) {
    if (localStorage.getItem("token")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.dispatchEvent(new Event("auth-change"));
    }
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));

    throw new Error(
      errorData.mensagem ||
        errorData.message ||
        `Erro ma requisição (Status: ${response.status}).`,
    );
  }

  const texto = await response.text();

  return texto ? JSON.parse(texto) : null;
};

export const api = {
  auth: {
    login: (email, senha) =>
      request("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, senha }),
      }),
    cadastro: (nome, email, senha) =>
      request("/api/auth/cadastro", {
        method: "POST",
        body: JSON.stringify({ nome, email, senha }),
      }),
  },

  filmes: {
    listar: () => request("/api/filmes"),

    buscarPorId: (id) => request(`/api/filmes/${id}`),

    criar: (filme) =>
      request("/api/filmes", { method: "POST", body: JSON.stringify(filme) }),

    atualizar: (id, filme) =>
      request(`/api/filmes/${id}`, {
        method: "PUT",
        body: JSON.stringify(filme),
      }),

    deletar: (id) => request(`api/filmes/${id}`, { method: "DELETE" }),

    uploadImagem: (id, arquivo) => {
      const formData = new FormData();
      formData.append("imagem", arquivo);
      return request(`/api/filmes/${id}/imagem`, {
        method: "POST",
        body: formData,
      });
    },

    removerImagem: (id) => {
      (`/api/filmes/${id}/imagem`, { method: "DELETE" });
    },

    salas: {
      listar: () => request("/api/salas"),

      buscarPorId: (id) => request(`/api/salas/${id}`),

      criar: (sala) =>
        request("/api/salas", { method: "POST", body: JSON.stringify(sala) }),

      deletar: (id) => request(`/api/salas/${id}`, { method: "DELETE" }),
    },

    sessoes: {
      //ListarPorFilme, listarPorData e listarAssentos      QUERY PARAMETERS
      listarPorFilme: (filmeId) => request(`/api/sessoes?filmeId=${filmeId}`),
      listarPorDada: (data) => request(`/api/sessoes?data=${data}`),
      listarAssentos: (id) => request(`/api/sessoes/${id}/assentos`),

      //criar, buscarPorId e deletar
      criarSessoes: (sessoes) =>
        request(`/api/sessoes`, {
          method: "POST",
          body: JSON.stringify(sessoes),
        }),
      buscarPorId: (idSessao) => request(`/api/sessoes/${idSessao}`),
      deletarSessao: (idSessao) =>
        request(`/api/sessoes/${idSessao}`, { method: "DELETE" }),
    },

    avaliacoes: {
      listarAvaliscoes: (idFilme) =>
        request(`/api/filmes/${idFilme}/avaliacao`),
      criarAvaliacao: (idFilme, avaliacao) =>
        request(`/api/filme/${idFilme}/avaliacao`, {
          method: "POST",
          body: JSON.stringify(avaliacao),
        }),
    },

    admin: {
      listarReservas: () => request(`/api/admin/reservas`),
      gerarRelatorio: () => request(`/api/admin/relatorios`),
      promoverUsuario: (idUsuario) =>
        request(`/api/admin/usuarios/${idUsuario}/promover`, {
          method: "PATCH",
        }),
    },

    reservas: {
      listarMinhas: () => request("/api/reservas/minhas"),
      cancelar: (id) => request(`/api/reservas/${id}`, { method: "DELETE" }),
      criarReservas: (sessaoId, assentoIds) =>
        request(`/api/reservas/`, {
          method: "POST",
          body: JSON.stringify({ sessaoId, assentoIds }),
        }),
    },
  },
};
