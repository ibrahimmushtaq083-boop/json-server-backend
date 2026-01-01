const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 3000;

// Use default middlewares (CORS, static, etc.)
server.use(middlewares);

// Use router
server.use(router);

// Start server
server.listen(PORT, () => {
  console.log(`✅ JSON Server is running on port ${PORT}`);
});
