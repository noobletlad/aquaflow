#!/bin/bash
# Setup OpenClaw Gateway for Nature Gallery
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

cd "$PROJECT_DIR"

# Set environment
export NODE_ENV=production
export OPENCLAW_GATEWAY_PORT=18789

# Create required directories
mkdir -p openclaw-config/openclaw-workspace/skills

# Start gateway
pnpm gateway:dev
