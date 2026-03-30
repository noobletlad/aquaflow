#!/bin/bash
# Setup OpenClaw Gateway for Nature Gallery

# Set environment
export NODE_ENV=production
export OPENCLAW_GATEWAY_PORT=18789

# Create required directories
mkdir -p openclaw-config/openclaw-workspace/skills

# Start gateway
cd aquaflow-x-openclaw
pnpm gateway:dev
