const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Autorization: `Bearer ${token}` } : {};
};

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
};
