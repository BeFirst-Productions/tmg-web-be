
const http = require('http');
const app = require('./app');
const config = require('./config');

const PORT = config.port;

const server = http.createServer(app);

server.listen(PORT, () => {
  
  console.log(`tmg-web-be listening on port : ${PORT}🚀✅`);
});
