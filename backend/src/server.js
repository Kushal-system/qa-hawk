
/* =========================================
   QA-HAWK v0.1.0
   Main Application Server
========================================= */

"use strict";

const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

// 1. Load environment variables

dotenv.config({
    path: path.join(__dirname, "../.env")
});

// 2. Initialize Express

const app = express();

// 3. Application configuration

const PORT = Number(process.env.PORT || 3000);

const APP_NAME =
    process.env.APP_NAME || "QA-Hawk";

const APP_VERSION =
    process.env.APP_VERSION || "0.1.0";

const NODE_ENV =
    process.env.NODE_ENV || "development";

// 4. Project directory configuration

const ROOT_DIR = path.resolve(
    __dirname, "../.."
);

const FRONTEND_DIR = path.join(
    ROOT_DIR, "frontend"
);

const ASSETS_DIR = path.join(
    ROOT_DIR, "assets"
);

// 5. Middleware

app.disable("x-powered-by");

app.use(express.json({
    limit: "100kb"
}));

// 6. Application Information API

app.get("/api/info", (req, res) => {

    res.json({
        success: true,
        application: APP_NAME,
        version: APP_VERSION,
        message: "Welcome to QA-Hawk!",
        description:
            "AI-powered Content Operations Platform"
    });

});

// 7. Health Check API

app.get("/api/health", (req, res) => {

    res.json({
        success: true,
        status: "healthy",
        application: APP_NAME,
        version: APP_VERSION,
        environment: NODE_ENV,
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });

});

// 8. Platform Modules API

app.get("/api/modules", (req, res) => {

    const modules = [

        {
            id: 1,
            name: "Website QA",
            status: "planned"
        },

        {
            id: 2,
            name: "SEO & AI Visibility",
            status: "planned"
        },

        {
            id: 3,
            name: "AI Content Assistant",
            status: "planned"
        },

        {
            id: 4,
            name: "Digital Asset Management",
            status: "planned"
        },

        {
            id: 5,
            name: "Multilingual QA",
            status: "planned"
        },

        {
            id: 6,
            name: "AI Taxonomy Assistant",
            status: "planned"
        },

        {
            id: 7,
            name: "Content Governance",
            status: "planned"
        },

        {
            id: 8,
            name: "Reporting & Customer Experience",
            status: "planned"
        }

    ];

    res.json({
        success: true,
        total: modules.length,
        modules: modules
    });

});

// 9. Handle unknown API endpoints

app.use("/api", (req, res) => {

    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });

});

// 10. Serve project assets

app.use(
    "/assets",
    express.static(ASSETS_DIR)
);

// 11. Serve frontend files

app.use(
    express.static(FRONTEND_DIR)
);

// 12. Dashboard home page

app.get("/", (req, res) => {

    res.sendFile(
        path.join(FRONTEND_DIR, "index.html")
    );

});

// 13. Handle invalid routes

app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Page not found"
    });

});

// 14. Global error handler

app.use((error, req, res, next) => {

    console.error(
        "QA-Hawk Error:",
        error.message
    );

    if (res.headersSent) {
        return next(error);
    }

    const status = error.status || 500;

    res.status(status).json({
        success: false,
        message: status === 500
            ? "Internal server error"
            : "Request could not be processed"
    });

});

// 15. Start QA-Hawk server

const server = app.listen(
    PORT,
    "127.0.0.1",
    () => {

        console.log(
            "========================================"
        );

        console.log("QA-HAWK APPLICATION SERVER");

        console.log(
            "========================================"
        );

        console.log(`Application : ${APP_NAME}`);
        console.log(`Version     : ${APP_VERSION}`);
        console.log(`Environment : ${NODE_ENV}`);

        console.log(
            `Dashboard   : http://localhost:${PORT}`
        );

        console.log(
            `Health API  : http://localhost:${PORT}/api/health`
        );

        console.log("Status      : Running");

        console.log(
            "========================================"
        );

    }
);

// 16. Server startup error handling

server.on("error", error => {

    console.error(
        "Server startup failed:",
        error.message
    );

    process.exit(1);

});
