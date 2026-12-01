const swaggerJsdoc = require("swagger-jsdoc");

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
                        id: {
                            type: "integer",
                            description: "Auto-generated user ID",
                            example: 1,
                        },
                        name: {
                            type: "string",
                            description: "Full name of the user",
                            example: "Rahul Sharma",
                        },
                        email: {
                            type: "string",
                            format: "email",
                            description: "Unique email address",
                            example: "rahul@example.com",
                        },
                        mobileNumber: {
                            type: "string",
                            description: "Contact phone number",
                            example: "9876543210",
                        },
                        address: {
                            type: "string",
                            description: "User residential address",
                            example: "Bhubaneswar, Odisha",
                        },
                        createdAt: {
                            type: "string",
                            format: "date-time",
                        },
                        updatedAt: {
                            type: "string",
                            format: "date-time",
                        },
                    },
                },
                UserInput: {
                    type: "object",
                    required: ["name", "email"],
                    properties: {
                        name: {
                            type: "string",
                            example: "Rahul Sharma",
                        },
                        email: {
                            type: "string",
                            format: "email",
                            example: "rahul@example.com",
                        },
                        mobileNumber: {
                            type: "string",
                            example: "9876543210",
                        },
                        address: {
                            type: "string",
                            example: "Bhubaneswar, Odisha",
                        },
                    },
                },
            },
        },
    },
    apis: ["./routes/*.js"], // Scans all route files for @swagger annotations
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;