const express = require('express');
const { getBlogs, createBlog, updateBlog, deleteBlog, addComment } = require('../controllers/blogController');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', getBlogs);
router.post('/', auth, createBlog);
router.put('/:id', auth, updateBlog);
router.delete('/:id', auth, deleteBlog);
router.post('/:id/comments', auth, addComment);

module.exports = router;
