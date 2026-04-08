#!/bin/bash

echo "🐬 Ollama Chat Dashboard - Startup Script"
echo "=========================================="
echo ""

# Check if Ollama is installed
if ! command -v ollama &> /dev/null; then
    echo "❌ Ollama is not installed!"
    echo "   Please install from: https://ollama.ai"
    exit 1
fi

# Check if Ollama service is running
if ! curl -s http://localhost:11434/api/tags > /dev/null 2>&1; then
    echo "⚠️  Ollama service is not running!"
    echo "   Starting Ollama..."
    ollama serve &
    sleep 3
fi

# Check if dolphin-mistral model is installed
if ! ollama list | grep -q "dolphin-mistral"; then
    echo "⚠️  Dolphin Mistral model not found!"
    echo "   Pulling model... (this may take a few minutes)"
    ollama pull dolphin-mistral
fi

echo "✅ Ollama is running"
echo "✅ Dolphin Mistral model is ready"
echo ""
echo "🚀 Starting development server..."
npm run dev
