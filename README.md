# Agent Experiment

A basic Akasha knowledge graph setup using LadybugDB.

## Project Structure

- `src/` - TypeScript source files
- `dist/` - Compiled JavaScript files (generated, not committed)
- `data/` - Database files (not committed)
  - `akasha-db/` - LadybugDB database files

## Development

```bash
# Install dependencies
npm install

# Run in development mode (TypeScript directly with tsx)
npm run dev

# Build TypeScript to JavaScript
npm run build

# Run compiled JavaScript
npm run start
```

## Requirements

- Node.js (for running - Bun has issues with native modules)
- Environment variables:
  - `OPENAI_API_KEY` - Required for embeddings
  - `DEEPSEEK_API_KEY` - Required for LLM

## Notes

- Database files are stored in `data/` directory (gitignored)
- Compiled JavaScript is in `dist/` directory (gitignored)
- Source TypeScript files are in `src/` directory
