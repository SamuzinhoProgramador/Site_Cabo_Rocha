export default {
  async fetch(request, env) {
    const auth = request.headers.get("Authorization");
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