const FinancialRecord = require("../models/FinancialRecord");

const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    // TOTAL INCOME & EXPENSE
    const totals = await FinancialRecord.aggregate([
      { $match: { user: userId, deleted: false } },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" },
        },
      },
    ]);

    let totalIncome = 0;
    let totalExpense = 0;

    totals.forEach((item) => {
      if (item._id === "income") totalIncome = item.total;
      if (item._id === "expense") totalExpense = item.total;
    });

    const netBalance = totalIncome - totalExpense;

    // CATEGORY-WISE EXPENSES
    const categoryTotals = await FinancialRecord.aggregate([
      { $match: { user: userId, deleted: false, type: "expense" } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
      { $sort: { total: -1 } },
    ]);

    // RECENT ACTIVITY
    const recentActivity = await FinancialRecord.find({
      user: userId,
      deleted: false,
    })
      .sort({ date: -1 })
      .limit(5);

    // MONTHLY TRENDS (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTrends = await FinancialRecord.aggregate([
      {
        $match: {
          user: userId,
          deleted: false,
          date: { $gte: sixMonthsAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
            type: "$type",
          },
          total: { $sum: "$amount" },
        },
      },
      {
        $project: {
          _id: 0,
          year: "$_id.year",
          month: "$_id.month",
          type: "$_id.type",
          total: 1,
        },
      },
      { $sort: { year: 1, month: 1 } },
    ]);

    res.json({
      totalIncome,
      totalExpense,
      netBalance,
      categoryTotals,
      recentActivity,
      monthlyTrends,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getDashboardSummary };