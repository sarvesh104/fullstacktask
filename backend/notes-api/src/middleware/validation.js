const validateNote = (req, res, next) => {
  const { title } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Title is required and cannot be empty'
    });
  }

  if (title.trim().length > 200) {
    return res.status(400).json({
      success: false,
      message: 'Title must be 200 characters or less'
    });
  }

  req.body.title = title.trim();
  if (req.body.content !== undefined) {
    req.body.content = String(req.body.content).trim();
  }

  next();
};

module.exports = { validateNote };
