const express = require('express');
const router = express.Router({ mergeParams: true });
const CommentController = require('../controllers/CommentController');
const { requireAuth } = require('../middleware/auth');

router.use(express.urlencoded({ extended: true }));

router.post('/posts/:postId/comments', requireAuth, CommentController.store);

router.post('/posts/:postId/comments/:commentId/delete', requireAuth, CommentController.destroy);

module.exports = router;
