import index from './index.html' with { type: 'html' };

Bun.serve({
  development: {
    hmr: true,
  },
  port: 3003,
  routes: {
    '/': index
  }
})