const FinancialRecord = require("../models/FinancialRecord");

// CREATE record (Analyst + Admin)
const createRecord = async (req, res) => {
  try {
    const { amount, type, category, date, notes } = req.body;

    const record = new FinancialRecord({
      user: req.user._id,
      amount,
      type,
      category,
      date: date || Date.now(),
      notes,
    });

    const saved = await record.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET all records (with filters + pagination)
const getRecords = async (req, res) => {
  try {
    const {
      type,
      category,
      startDate,
      endDate,
      page = 1,
      limit = 10,
    } = req.query;

    let filter = { user: req.user._id, deleted: false };

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;

    const records = await FinancialRecord.find(filter)
      .sort({ date: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await FinancialRecord.countDocuments(filter);

    res.json({
      records,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      totalRecords: total,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET single record
const getRecordById = async (req, res) => {
  try {
    const record = await FinancialRecord.findOne({
      _id: req.params.id,
      user: req.user._id,
      deleted: false,
    });

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE record
const updateRecord = async (req, res) => {
  try {
    const record = await FinancialRecord.findOne({
      _id: req.params.id,
      user: req.user._id,
      deleted: false,
    });

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    Object.assign(record, req.body);

    const updated = await record.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE (soft delete)
const deleteRecord = async (req, res) => {
  try {
    const record = await FinancialRecord.findOne({
      _id: req.params.id,
      user: req.user._id,
      deleted: false,
    });

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    record.deleted = true;
    await record.save();

    res.json({ message: "Record deleted (soft)" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};