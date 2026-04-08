# Quick Start Guide - Ollama Chat Dashboard

## 📋 Prerequisites Check

Before starting, make sure you have:
- ✅ Node.js (v16 or higher)
- ✅ Ollama installed ([Download here](https://ollama.ai))
- ✅ Dolphin Mistral model pulled

## 🚀 Quick Start (3 Steps)

### Step 1: Start Ollama
```bash
ollama serve
```
Keep this terminal running in the background.

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start the Dashboard
```bash
npm run dev
```

Open http://localhost:5173 in your browser!

## 🐬 Installing Dolphin Mistral Model

If you haven't pulled the model yet:
```bash
ollama pull dolphin-mistral
```

Verify it's installed:
```bash
ollama list
```

## 🔧 Alternative: Use the Start Script

We've included a convenience script that checks everything:
```bash
./start.sh
```

This will:
1. Check if Ollama is installed
2. Start Ollama service if needed
3. Pull Dolphin Mistral if not present
4. Start the dev server

## 🧪 Testing the API Connection

Test if Ollama is responding:
```bash
curl http://localhost:11434/api/tags
```

Test the model directly:
```bash
curl http://localhost:11434/api/generate -d '{
  "model": "dolphin-mistral",
  "prompt": "Hello, tell me a joke",
  "stream": false
}'
```

## 🎨 Features

- **ChatGPT-like Interface**: Clean white theme, just like ChatGPT
- **Uncensored AI**: Dolphin Mistral has fewer restrictions
- **100% Local**: All processing happens on your machine
- **Privacy First**: No data sent to external servers
- **Fast**: Direct connection to local Ollama API

## ⚙️ Configuration

### Change the Model
Edit `src/App.jsx` line ~37:
```javascript
model: 'dolphin-mistral',  // Change to any Ollama model
```

### Change the Port
Edit `vite.config.js` to change the dev server port:
```javascript
export default defineConfig({
  server: {
    port: 3000  // Change from default 5173
  }
})
```

## 🐛 Troubleshooting

### "Could not connect to Ollama"
1. Make sure Ollama is running: `ollama serve`
2. Check the service: `curl http://localhost:11434/api/tags`
3. Restart Ollama if needed

### Model not found
```bash
ollama pull dolphin-mistral
ollama list  # Verify it's there
```

### Port already in use
```bash
# Kill the process using port 5173
lsof -ti:5173 | xargs kill -9

# Or use a different port in vite.config.js
```

### CORS Errors
Ollama's API should allow localhost connections by default. If you have issues:
1. Check firewall settings
2. Ensure you're accessing via http://localhost:5173 (not 127.0.0.1)

## 📚 Using Other Models

You can use any Ollama model:
```bash
# Pull other models
ollama pull llama2
ollama pull mistral
ollama pull codellama
ollama pull neural-chat

# Update App.jsx to use different model
model: 'llama2',  // or 'mistral', 'codellama', etc.
```

## 🔒 About Uncensored Models

Dolphin Mistral is an "uncensored" version of Mistral, meaning:
- ✅ Fewer content restrictions
- ✅ More flexibility in responses
- ⚠️ May generate inappropriate content
- ⚠️ Use responsibly and ethically

## 📖 Learn More

- [Ollama Documentation](https://github.com/ollama/ollama)
- [Dolphin Model Info](https://huggingface.co/cognitivecomputations/dolphin-2.5-mixtral-8x7b)
- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)

## 📝 License

MIT - Feel free to use and modify!
