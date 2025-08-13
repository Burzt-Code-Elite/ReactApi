import { createServer } from 'http';
import { readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Import API handlers
import authHandler from './api/auth/index.js';
import usersHandler from './api/users/index.js';
import postsHandler from './api/posts/index.js';
import postByIdHandler from './api/posts/[id].js';

const port = process.env.PORT || 3000;

// Create HTTP server
const server = createServer(async (req, res) => {
  // Parse request body for POST/PUT requests
  let body = '';
  if (req.method === 'POST' || req.method === 'PUT') {
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        req.body = JSON.parse(body);
      } catch (e) {
        req.body = {};
      }
    });
  }

  // Parse URL and query parameters
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  
  // Convert query params to object
  req.query = {};
  url.searchParams.forEach((value, key) => {
    req.query[key] = value;
  });

  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Set content type to JSON for API routes
  if (pathname.startsWith('/api/')) {
    res.setHeader('Content-Type', 'application/json');
  }

  // Route handling
  try {
    // Health check
    if (pathname === '/api/health') {
      res.writeHead(200);
      res.end(JSON.stringify({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        message: 'Node.js API server is running successfully'
      }));
      return;
    }

    // Auth routes
    if (pathname === '/api/auth') {
      return authHandler(req, res);
    }

    // User routes
    if (pathname === '/api/users') {
      return usersHandler(req, res);
    }

    // Posts routes
    if (pathname === '/api/posts') {
      return postsHandler(req, res);
    }

    // Dynamic post routes (e.g., /api/posts/123)
    const postIdMatch = pathname.match(/^\/api\/posts\/(.+)$/);
    if (postIdMatch) {
      req.query.id = postIdMatch[1];
      return postByIdHandler(req, res);
    }

    // Serve static files (React app)
    if (pathname === '/' || pathname.startsWith('/src/') || pathname.endsWith('.tsx') || pathname.endsWith('.ts') || pathname.endsWith('.jsx') || pathname.endsWith('.js') || pathname.endsWith('.css')) {
      // This would normally be handled by Vite in development
      // For production, you'd serve built static files from a dist folder
      res.writeHead(404);
      res.end('Development server needed for React app');
      return;
    }

    // 404 for unmatched routes
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Route not found' }));

  } catch (error) {
    console.error('Server error:', error);
    res.writeHead(500);
    res.end(JSON.stringify({ error: 'Internal server error' }));
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Node.js API server running at http://0.0.0.0:${port}`);
  console.log(`📁 API endpoints available at:`);
  console.log(`   GET  /api/health`);
  console.log(`   GET  /api/auth`);
  console.log(`   POST /api/auth`);
  console.log(`   GET  /api/users`);
  console.log(`   GET  /api/posts`);
  console.log(`   POST /api/posts`);
  console.log(`   GET  /api/posts/:id`);
  console.log(`   PUT  /api/posts/:id`);
  console.log(`   DELETE /api/posts/:id`);
});