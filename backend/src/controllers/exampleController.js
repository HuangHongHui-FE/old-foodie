const Example = require('../models/example');

// @desc    Get all examples
// @route   GET /api/examples
// @access  Public
exports.getExamples = async (ctx) => {
  try {
    const examples = await Example.find();
    ctx.body = {
      success: true,
      count: examples.length,
      data: examples,
    };
  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      error: 'Server Error',
    };
  }
};

// @desc    Add example
// @route   POST /api/examples
// @access  Public
exports.addExample = async (ctx) => {
  try {
    const example = await Example.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = {
      success: true,
      data: example,
    };
  } catch (err) {
    if (err.name === 'ValidationError') {
      ctx.status = 400;
      ctx.body = {
        success: false,
        error: Object.values(err.errors).map((val) => val.message),
      };
    } else {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: 'Server Error',
      };
    }
  }
};
