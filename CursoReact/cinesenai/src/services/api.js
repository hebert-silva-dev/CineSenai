// A única parte do projeto que conversa com o servidor
const request = async (url, options = {}) => {
  const headers = { ...options.headers };
  if (!(options.body instanceof FormData))
    headers["Content-Type"] = "application/json";

  const token = localStorage.getItem("token");
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(url, { ...options, headers });

  const texto = await response.text();
  let dados = null;
  try {
    dados = texto ? JSON.parse(texto) : null;
  } catch {
    dados = null;
  }

  if (!response.ok) {
    throw new Error(
      dados?.mensagem || dados?.message || `Erro ${response.status}`,
    );
  }
  return dados;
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
    deletar: (id) => request(`/api/filmes/${id}`, { method: "DELETE" }),
    uploadImagem: (id, arquivo) => {
      const formData = new FormData();
      formData.append("imagem", arquivo);
      return request(`/api/filmes/${id}/imagem`, {
        method: "POST",
        body: formData,
      });
    },
    removerImagem: (id) =>
      request(`/api/filmes/${id}/imagem`, { method: "DELETE" }),
  },

  salas: {
    listar: () => request("/api/salas"),
    buscarPorId: (id) => request(`/api/salas/${id}`),
    criar: (sala) =>
      request("/api/salas", { method: "POST", body: JSON.stringify(sala) }),
    deletar: (id) => request(`/api/salas/${id}`, { method: "DELETE" }),
  },

  sessoes: {
    listarPorFilme: (filmeId) => request(`/api/sessoes?filmeId=${filmeId}`),
    listarPorData: (data) => request(`/api/sessoes?data=${data}`),
    buscarPorId: (id) => request(`/api/sessoes/${id}`),
    listarAssentos: (id) => request(`/api/sessoes/${id}/assentos`),
    criar: (sessao) =>
      request("/api/sessoes", { method: "POST", body: JSON.stringify(sessao) }),
    deletar: (id) => request(`/api/sessoes/${id}`, { method: "DELETE" }),
  },

  reservas: {
    criar: (sessaoId, assentoIds) =>
      request("/api/reservas", {
        method: "POST",
        body: JSON.stringify({ sessaoId, assentoIds }),
      }),
    listarMinhas: () => request("/api/reservas/minhas"),
    cancelar: (id) => request(`/api/reservas/${id}`, { method: "DELETE" }),
  },

  avaliacoes: {
    listar: (filmeId) => request(`/api/filmes/${filmeId}/avaliacoes`),
    criar: (filmeId, avaliacao) =>
      request(`/api/filmes/${filmeId}/avaliacoes`, {
        method: "POST",
        body: JSON.stringify(avaliacao),
      }),
  },

  admin: {
    listarReservas: () => request("/api/admin/reservas"),
    gerarRelatorio: () => request("/api/admin/relatorios"),
    promoverUsuario: (id) =>
      request(`/api/admin/usuarios/${id}/promover`, { method: "PATCH" }),
  },
};
