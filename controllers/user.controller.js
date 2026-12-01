const { Op } = require("sequelize");
const User = require("../models/user.model");

// 1. CREATE USER
exports.createUser = async (req, res) => {
    try {
        const { name, email, mobileNumber, address } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required.",
            });
        }

        // Check if email already exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered.",
            });
        }

        const newUser = await User.create({
            name,
            email,
            mobileNumber,
            address,
        });

        return res.status(201).json({
            success: true,
            message: "User created successfully.",
            data: newUser,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error",
        });
    }
};

// 2. GET ALL USERS (WITH PAGINATION & SEARCH BY NAME)
exports.getAllUsers = async (req, res) => {
    try {
        // Query params: ?page=1&limit=10&search=john
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const search = req.query.search ? req.query.search.trim() : "";
        const offset = (page - 1) * limit;

        // Build dynamic search condition
        const whereCondition = search
            ? {
                name: {
                    [Op.like]: `%${search}%`, // Case-insensitive in standard MySQL collations
                },
            }
            : {};

        const { count, rows } = await User.findAndCountAll({
            where: whereCondition,
            limit,
            offset,
            order: [["createdAt", "DESC"]],
        });

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully.",
            pagination: {
                totalRecords: count,
                currentPage: page,
                totalPages: Math.ceil(count / limit),
                limit,
            },
            data: rows,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error",
        });
    }
};

// 3. GET SINGLE USER BY ID (Helper for standard CRUD)
exports.getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        return res.status(200).json({
            success: true,
            data: user,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error",
        });
    }
};

// 4. UPDATE USER BY ID
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, mobileNumber, address } = req.body;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        // If updating email, ensure it doesn't belong to another user
        if (email && email !== user.email) {
            const emailTaken = await User.findOne({ where: { email } });
            if (emailTaken) {
                return res.status(409).json({
                    success: false,
                    message: "Email is already in use by another user.",
                });
            }
        }

        await user.update({
            name: name ?? user.name,
            email: email ?? user.email,
            mobileNumber: mobileNumber ?? user.mobileNumber,
            address: address ?? user.address,
        });

        return res.status(200).json({
            success: true,
            message: "User updated successfully.",
            data: user,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error",
        });
    }
};

// 5. DELETE USER BY ID
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        await user.destroy();

        return res.status(200).json({
            success: true,
            message: "User deleted successfully.",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error",
        });
    }
};