const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");

exports.createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({
    ...req.body,
    owner: req.user._id,
  });

  res.status(201).json(task);
});

exports.getTasks = asyncHandler(async (req, res) => {
  const { status, priority, page = 1, limit = 5, sort } = req.query;

  const filter = { owner: req.user._id };

  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  const pageNumber = Math.max(1, parseInt(page, 10)) || 1;
  const limitNumber = Math.max(1, parseInt(limit, 10)) || 5;
  const skip = (pageNumber - 1) * limitNumber;

  const query = Task.find(filter).skip(skip).limit(limitNumber);

  if (sort) query.sort(sort);

  const tasks = await query;
  const total = await Task.countDocuments(filter);

  res.json({
    total,
    page: pageNumber,
    pages: Math.ceil(total / limitNumber),
    data: tasks,
  });
});

exports.getTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  res.json(task);
});

exports.updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!task) {
    res.status(404);
    throw new Error("Task not found or not authorized");
  }

  res.json(task);
});

exports.deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!task) {
    res.status(404);
    throw new Error("Task not found or not authorized");
  }

  res.json({ message: "Deleted successfully" });
});