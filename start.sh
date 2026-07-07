#!/bin/bash
export PATH="$HOME/.local/bin:$PATH"
cd "$(dirname "$0")"
echo "🚀 Starting StickerVerse..."
npm run dev
