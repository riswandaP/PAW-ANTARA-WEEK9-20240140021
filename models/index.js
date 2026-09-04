const sequelize = require("../config/database");
const User = require("./user.model");
const Todo = require("./todo.model");
const Category = require("./category.model");

// Relasi User - Todo
User.hasMany(Todo, { foreignKey: "user_id", onDelete: "CASCADE" });
Todo.belongsTo(User, { foreignKey: "user_id" });

// Relasi User - Category
User.hasMany(Category, { foreignKey: "user_id", onDelete: "CASCADE" });
Category.belongsTo(User, { foreignKey: "user_id" });

// Relasi Category - Todo
Category.hasMany(Todo, { foreignKey: "category_id", onDelete: "SET NULL" });
Todo.belongsTo(Category, { foreignKey: "category_id", as: "category" });

module.exports = {
  sequelize,
  User,
  Todo,
  Category,
};
