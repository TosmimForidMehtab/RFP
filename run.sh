#!/bin/bash

echo "Starting AI RFP Management..."
set -e

timestamp() { echo "[$(date +"%Y-%m-%d %H:%M:%S")]"; }

# Backend API
(
  cd backend
  timestamp; echo "🚀 Starting API..."
  npm run start
) &

# Backend Worker
(
  cd backend
  timestamp; echo "🤖 Starting Worker..."
  npm run worker
) &

# Frontend
(
  cd frontend
  timestamp; echo "🌐 Starting Frontend..."
  npm run dev
) &

wait
