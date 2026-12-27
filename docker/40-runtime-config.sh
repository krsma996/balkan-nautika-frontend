#!/bin/sh
set -eu

# Generiše config.js iz environment varijabli pri startu kontejnera.
cat > /usr/share/nginx/html/config.js <<EOF
window.__APP_CONFIG__ = {
  KEYCLOAK_URL: "${KEYCLOAK_URL:-}",
  KEYCLOAK_REALM: "${KEYCLOAK_REALM:-nautika-oglasi}",
  KEYCLOAK_CLIENT_ID: "${KEYCLOAK_CLIENT_ID:-nautika-app}"
};
EOF

echo "runtime config: KEYCLOAK_URL=${KEYCLOAK_URL:-<prazno>}"