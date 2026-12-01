export default {
  async fetch(request, env) {
    const auth = request.headers.get("Authorization");
    // Substitui 'admin' e '1234' pelo utilizador e senha que quiseres
    const expected = "Basic " + btoa("samuel:Jay_14");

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