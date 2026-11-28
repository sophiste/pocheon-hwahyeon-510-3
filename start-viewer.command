#!/bin/bash
cd "$(dirname "$0")"
if [ ! -d "dist" ]; then
  npm run build
fi
(sleep 1 && open "http://127.0.0.1:4173") &
npm run preview -- --host 127.0.0.1 --port 4173
