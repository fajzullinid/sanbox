#!/bin/bash

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ -f "$SCRIPT_DIR/.env" ]; then
  set -a
  source "$SCRIPT_DIR/.env"
  set +a
fi

echo "$GRCH_PAT" | docker login ghcr.io -u fajzullinid --password-stdin

cd ~/source/sanbox/src/backend
docker build -t ghcr.io/fajzullinid/sanbox/backend:latest .
docker push ghcr.io/fajzullinid/sanbox/backend:latest

cd ~/source/sanbox/src/frontend
docker build -t ghcr.io/fajzullinid/sanbox/frontend:latest .
docker push ghcr.io/fajzullinid/sanbox/frontend:latest