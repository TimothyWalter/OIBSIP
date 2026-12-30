#!/usr/bin/env bash
set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then
  echo "Run as root: sudo ./ufw_configuration.sh"
  exit 1
fi

echo "Applying UFW baseline configuration..."

ufw --force reset
ufw default deny incoming
ufw default allow outgoing

echo "Allowing SSH (22/tcp)..."
ufw allow ssh

echo "Denying HTTP (80/tcp)..."
ufw deny http

echo "Allowing HTTPS (443/tcp)..."
ufw allow https

echo "Denying example untrusted IP range (203.0.113.0/24)..."
ufw deny from 203.0.113.0/24

echo "Enabling UFW..."
ufw --force enable

echo "Current UFW status:"
ufw status verbose
