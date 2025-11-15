import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 8080;

// Serve static files from the project root.
// This setup is for an environment that transpiles TSX on the fly in the browser.
app.use(express.static(__dirname, {
  setHeaders: (res, filePath) => {
    // The browser needs to know how to handle .ts and .tsx files when requested via <script type="module">
    if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
      // Serve them as JavaScript modules
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    }
  }
}));

// Since this is a single-page application using React Router, all
// navigation requests that are not for static files should be redirected
// to the entrypoint of the application, index.html.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
