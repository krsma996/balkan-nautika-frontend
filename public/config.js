// U dev modu (npm run dev) ostaje prazno -> koriste se vrednosti iz .env.local.
// U Docker kontejneru ovaj fajl se prepisuje pri startu (docker/40-runtime-config.sh).
window.__APP_CONFIG__ = {};
