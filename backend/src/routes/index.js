const Router = require('@koa/router');
const exampleRoutes = require('./exampleRoutes');

const router = new Router({ prefix: '/api' });

// Health Check
router.get('/health', async (ctx) => {
  ctx.body = { status: 'ok', message: 'Server is running' };
});

// Example Routes
router.use('/examples', exampleRoutes.routes(), exampleRoutes.allowedMethods());

module.exports = router;
