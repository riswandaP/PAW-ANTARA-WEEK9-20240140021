const { Op } = require("sequelize");
const { Todo, Category } = require("../models");
const sendResponse = require("../utils/response");

// GET /api/todos -> ambil semua todo milik user yg login (dengan dukungan filter & eager loading kategori)
async function getTodos(req, res) {
  try {
    const { status, priority, category_id, search } = req.query;

    const where = { user_id: req.session.userId };

    // Filter status selesai / belum
    if (status === "completed" || status === "done") {
      where.is_done = true;
    } else if (status === "pending" || status === "active") {
      where.is_done = false;
    }

    // Filter priority
    if (priority && ["low", "medium", "high"].includes(priority.toLowerCase())) {
      where.priority = priority.toLowerCase();
    }

    // Filter category
    if (category_id) {
      where.category_id = category_id;
    }

    // Filter search keyword
    if (search && search.trim() !== "") {
      const keyword = `%${search.trim()}%`;
      where[Op.or] = [
        { title: { [Op.iLike]: keyword } },
        { description: { [Op.iLike]: keyword } },
      ];
    }

    const todos = await Todo.findAll({
      where,
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["id", "name", "color"],
        },
      ],
      order: [
        ["is_done", "ASC"], // Belum selesai di atas
        ["due_date", "ASC"], // Deadline terdekat
        ["createdAt", "DESC"],
      ],
    });

    return sendResponse(res, {
      message: "Berhasil ambil todo",
      data: todos,
    });
  } catch (err) {
    return sendResponse(res, {
      code: 500,
      success: false,
      message: err.message,
    });
  }
}

// POST /api/todos -> tambah todo baru
async function addTodo(req, res) {
  try {
    const { title, description, priority, due_date, category_id } = req.body;

    if (!title || title.trim() === "") {
      return sendResponse(res, {
        code: 400,
        success: false,
        message: "title wajib diisi",
      });
    }

    // Verifikasi category_id jika dikirim
    let validCategoryId = null;
    if (category_id) {
      const cat = await Category.findOne({
        where: { id: category_id, user_id: req.session.userId },
      });
      if (cat) {
        validCategoryId = cat.id;
      }
    }

    const todo = await Todo.create({
      title: title.trim(),
      description: description || null,
      priority: priority && ["low", "medium", "high"].includes(priority) ? priority : "medium",
      due_date: due_date || null,
      category_id: validCategoryId,
      user_id: req.session.userId,
    });

    // Ambil data todo beserta relasi category-nya
    const createdTodo = await Todo.findByPk(todo.id, {
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["id", "name", "color"],
        },
      ],
    });

    return sendResponse(res, {
      code: 201,
      message: "Todo berhasil ditambahkan",
      data: createdTodo,
    });
  } catch (err) {
    return sendResponse(res, {
      code: 500,
      success: false,
      message: err.message,
    });
  }
}

// PUT /api/todos/:id -> update todo (title / is_done / description / priority / due_date / category_id)
async function updateTodo(req, res) {
  try {
    const { id } = req.params;
    const { title, is_done, description, priority, due_date, category_id } = req.body;

    const todo = await Todo.findOne({
      where: { id, user_id: req.session.userId },
    });

    if (!todo) {
      return sendResponse(res, {
        code: 404,
        success: false,
        message: "Todo tidak ditemukan",
      });
    }

    if (title !== undefined) todo.title = title.trim();
    if (is_done !== undefined) todo.is_done = Boolean(is_done);
    if (description !== undefined) todo.description = description;
    if (priority !== undefined && ["low", "medium", "high"].includes(priority)) {
      todo.priority = priority;
    }
    if (due_date !== undefined) todo.due_date = due_date || null;
    if (category_id !== undefined) {
      if (category_id === null || category_id === "") {
        todo.category_id = null;
      } else {
        const cat = await Category.findOne({
          where: { id: category_id, user_id: req.session.userId },
        });
        if (cat) todo.category_id = cat.id;
      }
    }

    await todo.save();

    const updatedTodo = await Todo.findByPk(todo.id, {
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["id", "name", "color"],
        },
      ],
    });

    return sendResponse(res, {
      message: "Todo berhasil diupdate",
      data: updatedTodo,
    });
  } catch (err) {
    return sendResponse(res, {
      code: 500,
      success: false,
      message: err.message,
    });
  }
}

// DELETE /api/todos/:id -> hapus todo
async function deleteTodo(req, res) {
  try {
    const { id } = req.params;

    const todo = await Todo.findOne({
      where: { id, user_id: req.session.userId },
    });

    if (!todo) {
      return sendResponse(res, {
        code: 404,
        success: false,
        message: "Todo tidak ditemukan",
      });
    }

    await todo.destroy();

    return sendResponse(res, { message: "Todo berhasil dihapus" });
  } catch (err) {
    return sendResponse(res, {
      code: 500,
      success: false,
      message: err.message,
    });
  }
}

module.exports = { getTodos, addTodo, updateTodo, deleteTodo };
