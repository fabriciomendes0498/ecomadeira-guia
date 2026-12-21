/*
  sw.js - "service worker"
  Guarda uma cópia dos arquivos do app no celular. Com isso:
   - o Chrome permite "Instalar app";
   - o app abre mesmo sem internet (depois de aberto uma vez).
  Sempre que mudar algum arquivo, aumente o número da VERSAO abaixo
  para o celular baixar a versão nova.
*/
const VERSAO = "ecomadeira-v4";
const ARQUIVOS = ["./", "index.html", "estilo.css", "app.js", "especies.js", "manifest.json", "icone-192.png", "icone-512.png"];

// Ao instalar: guarda os arquivos
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSAO).then((cache) => cache.addAll(ARQUIVOS)));
  self.skipWaiting();
});

// Ao ativar: apaga cópias de versões antigas
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((nomes) =>
    Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n)))));
  self.clients.claim();
});

// Ao pedir um arquivo: tenta a internet; se não tiver, usa a cópia guardada
self.addEventListener("fetch", (e) => {
  e.respondWith(
    fetch(e.request)
      .then((resposta) => {
        const copia = resposta.clone();
        caches.open(VERSAO).then((cache) => cache.put(e.request, copia));
        return resposta;
      })
      .catch(() => caches.match(e.request))
  );
});
