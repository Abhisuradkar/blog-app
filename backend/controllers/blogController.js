const Blog = require('../models/Blog');
const Comment = require('../models/Comment');

exports.getBlogs = async (req, res) => {
  const blogs = await Blog.find().populate('author', 'username').populate({
    path: 'comments',
    populate: { path: 'author', select: 'username' }
  });
  res.json(blogs);
};

exports.createBlog = async (req, res) => {
  const { title, content } = req.body;
  const blog = new Blog({ title, content, author: req.user });
  await blog.save();
  res.json(blog);
};

exports.updateBlog = async (req, res) => {
  const { id } = req.params;
  const updated = await Blog.findByIdAndUpdate(id, req.body, { new: true });
  res.json(updated);
};

exports.deleteBlog = async (req, res) => {
  const { id } = req.params;
  await Blog.findByIdAndDelete(id);
  res.json({ message: 'Blog deleted' });
};

exports.addComment = async (req, res) => {
  const { id } = req.params; // blog id
  const { text } = req.body;

  const comment = new Comment({ text, author: req.user, blog: id });
  await comment.save();

  const blog = await Blog.findById(id);
  blog.comments.push(comment._id);
  await blog.save();

  res.json(comment);
};
