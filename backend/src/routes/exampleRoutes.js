const Router = require('@koa/router');
const { getExamples, addExample } = require('../controllers/exampleController');

const router = new Router();

router.get('/', getExamples);
router.post('/', addExample);

module.exports = router;
