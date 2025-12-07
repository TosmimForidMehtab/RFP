#!/bin/bash

echo "Installing dependencies..."
set -e

timestamp() { echo "[$(date +"%Y-%m-%d %H:%M:%S")]"; }

# Backend install
(
  cd backend
  timestamp; echo "Installing backend dependencies..."
  npm install
)

# Frontend install
(
  cd frontend
  timestamp; echo "Installing frontend dependencies..."
  npm install
)

timestamp; echo "All dependencies installed successfully!"
