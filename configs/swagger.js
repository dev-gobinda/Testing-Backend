const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "User Management API",
            version: "1.0.0",
            description:
                "Express & Sequelize (MySQL) REST API for User CRUD, Pagination, and Search by Name",
        },
        servers: [
            {
                url: "https://testing-backend-psi.vercel.app",
                description: "Production Server (Vercel)",
            },
            {
                url: `http://localhost:${process.env.PORT || 5000}`,
                description: "Local Development Server",
            },
        ],
        components: {
            schemas: {
                User: {
                    type: "object",
                    required: ["name", "email"],
                    properties: {
                        id: { type: "integer", example: 1 },
                        name: { type: "string", example: "Rahul Sharma" },
                        email: { type: "string", format: "email", example: "rahul@example.com" },
                        mobileNumber: { type: "string", example: "9876543210" },
                        address: { type: "string", example: "Bhubaneswar, Odisha" },
                        createdAt: { type: "string", format: "date-time" },
                        updatedAt: { type: "string", format: "date-time" },
                    },
                },
                UserInput: {
                    type: "object",
                    required: ["name", "email"],
                    properties: {
                        name: { type: "string", example: "Rahul Sharma" },
                        email: { type: "string", format: "email", example: "rahul@example.com" },
                        mobileNumber: { type: "string", example: "9876543210" },
                        address: { type: "string", example: "Bhubaneswar, Odisha" },
                    },
                },
            },
        },
    },
    apis: [path.resolve(__dirname, "../routes/user.routes.js")],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;