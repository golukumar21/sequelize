const Category = require("../models/category");
const Product = require("../models/product");
const asyncHandler = require("../utils/asyncHandler");

exports.createCategory = asyncHandler(async (req, res, next) => {
  const newCategory = await Category.create(req.body);

  return res.status(201).json({
    message: "Category created successfully",
    data: newCategory,
  });
});

exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.findAll();

    return res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
};

exports.updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({
        error: "Category not found",
      });
    }

    category.name = req.body.name;

    const updatedCategory = await category.save();
    return res.status(200).json(updatedCategory);
    // const [updatedRows, updatedCategories] = await Category.update(
    //   {
    //     name: req.body.name,
    //   },
    //   {
    //     where: {
    //       id: req.params.id,
    //     },
    //     returning: true,
    //   },
    // );
    // console.log(updatedRows);

    // if (updatedRows === 0) {
    //   return res.status(404).json({
    //     error: "Category not found",
    //   });
    // }

    // return res.status(200).json(updatedCategories[0]);
  } catch (error) {
    next(error);
  }
};

exports.deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    const productCount = await Product.count({
      where: {
        categoryId: category.id,
      },
    });

    if (productCount > 0) {
      return res.status(409).json({
        error: `Category id is being used in ${productCount} product(s)`,
      });
    }

    await category.destroy();

    // const deletedCount = await Category.destroy({
    //   where: {
    //     id: req.params.id,
    //   },
    // });

    // if (deletedCount === 0) {
    //   return res.status(404).json({
    //     error: "Category not found",
    //   });
    // }

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
};
