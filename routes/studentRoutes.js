import express from 'express';
import { body, validationResult } from 'express-validator';
import Student from '../models/Student.js';

const router = express.Router();

const studentRules = [
  body('name').isString().notEmpty().withMessage('name is required'),
  body('rollNumber').isString().notEmpty().withMessage('rollNumber is required'),
  body('email').isEmail().withMessage('valid email required'),
];

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array(),
    });
  }
  next();
};

// GET /api/students?page=1&limit=10&search=ra&sort=marks
router.get('/', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit) || 10, 1);
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.search) {
      filter.name = { $regex: req.query.search, $options: 'i' };
    }

    const sort = {};
    if (req.query.sort) {
      sort[req.query.sort] = req.query.order === 'desc' ? -1 : 1;
    } else {
      sort.enrolledAt = -1;
    }

    const [data, total] = await Promise.all([
      Student.find(filter).sort(sort).skip(skip).limit(limit),
      Student.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/students/:id
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({ success: true, data: student });
  } catch (err) {
    res.status(400).json({ success: false, message: 'Invalid ID' });
  }
});

// POST /api/students
router.post('/', studentRules, handleValidation, async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, id: student._id, data: student });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/students/:id
router.put('/:id', studentRules, handleValidation, async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({ success: true, data: student });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PATCH /api/students/:id
router.patch('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({ success: true, data: student });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/students/:id
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ success: false, message: 'Invalid ID' });
  }
});

export default router;