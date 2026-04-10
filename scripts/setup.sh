#!/usr/bin/env bash
set -euo pipefail

echo "LaunchKit Setup"
echo "==============="

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Node.js is required. Install via .tool-versions or nvm."; exit 1; }
command -v pnpm >/dev/null 2>&1 || { echo "pnpm is required. Install: npm install -g pnpm"; exit 1; }

NODE_VERSION=$(node -v | cut -d. -f1 | tr -d 'v')
if [ "$NODE_VERSION" -lt 22 ]; then
  echo "Node.js 22+ is required. Current: $(node -v)"
  exit 1
fi

echo "Node.js $(node -v)"
echo "pnpm $(pnpm -v)"

# Install dependencies
echo ""
echo "Installing dependencies..."
pnpm install

echo ""
echo "Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Create a Firebase project at https://console.firebase.google.com"
echo "  2. Enable Authentication with Google Sign-In provider"
echo "  3. Create a Firestore database"
echo "  4. Generate a service account key and base64-encode it"
echo "  5. Copy .env.example files and fill in your Firebase values"
echo "     (or use 'pnpm secrets' with 1Password)"
echo "  6. Run 'pnpm dev' to start development"
echo "  7. Open http://localhost:3000"
