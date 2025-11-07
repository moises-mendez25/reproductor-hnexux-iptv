const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

app.use('/proxy', createProxyMiddleware({
  target: 'https://streaming005.gestec-video.com',
  changeOrigin: true,
  pathRewrite: {
    '^/proxy': '', // Elimina "/proxy" de la URL
  },
  onProxyRes: function (proxyRes, req, res) {
    proxyRes.headers['Access-Control-Allow-Origin'] = '*';
    proxyRes.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, PATCH, OPTIONS';
    proxyRes.headers['Access-Control-Allow-Headers'] = 'Origin, Content-Type, X-Auth-Token';
  }
}));

app.listen(3001, () => {
  console.log('Proxy server running on port 3001');
});
