# Ollama Chat Dashboard - Dolphin Mistral

A ChatGPT-like React interface for interacting with the Dolphin Mistral uncensored AI model via Ollama.

## Features

- 🎨 Clean ChatGPT-style white theme interface
- 🐬 Direct integration with Ollama's Dolphin Mistral model
- 💬 Real-time chat with streaming support
- 📱 Responsive design
- 🚀 Fast and lightweight

## Prerequisites

1. **Install Ollama**: Download from [ollama.ai](https://ollama.ai)
2. **Pull Dolphin Mistral model**:
   ```bash
   ollama pull dolphin-mistral
   ```

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Make sure Ollama is running:
   ```bash
   ollama serve
   ```

4. Open your browser to `http://localhost:5173`

## How It Works

The dashboard connects to Ollama's local API (running on `http://localhost:11434`) and sends your prompts to the Dolphin Mistral model. The model is uncensored, meaning it has fewer content restrictions than typical commercial AI models.

## API Configuration

The app uses Ollama's REST API:
- **Endpoint**: `http://localhost:11434/api/generate`
- **Model**: `dolphin-mistral`
- **Method**: POST with JSON payload

## Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Tech Stack

- React 18
- Vite
- Pure CSS (no UI frameworks)
- Ollama API

## Important Notes

⚠️ **Dolphin Mistral is an uncensored model**. It may generate content without typical safety filters. Use responsibly and ethically.

## Troubleshooting

If you get connection errors:
1. Make sure Ollama is running: `ollama serve`
2. Verify the model is installed: `ollama list`
3. Test the API: `curl http://localhost:11434/api/tags`

## License

MIT
