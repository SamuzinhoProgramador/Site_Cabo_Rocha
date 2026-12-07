export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Libera o arquivo de configuração do CMS para evitar bloqueio de fetch
    if (url.pathname === "/admin/config.yml") {
      return env.ASSETS.fetch(request);
    }

    const auth = request.headers.get("Authorization");
    const expected = "Basic " + btoa("samuel:1234");

    if (auth !== expected) {
      return new Response("Acesso restrito", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="Area Privada"',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};