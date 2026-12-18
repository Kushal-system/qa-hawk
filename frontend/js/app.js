
/* =========================================
   QA-HAWK v0.1.0
   Main Application Controller
========================================= */

"use strict";

// Application configuration

const modules = [

    {
        id: 1,
        page: "website-qa",
        name: "Website QA",
        icon: "◎",
        description:
            "Detect broken links, missing images, heading issues and accessibility problems."
    },

    {
        id: 2,
        page: "seo",
        name: "SEO & AI Visibility",
        icon: "↗",
        description:
            "Analyze metadata, search optimization and AI search visibility."
    },

    {
        id: 3,
        page: "content",
        name: "AI Content Assistant",
        icon: "✦",
        description:
            "Improve content quality, grammar, readability and content freshness."
    },

    {
        id: 4,
        page: "dam",
        name: "Digital Asset Management",
        icon: "▣",
        description:
            "Identify duplicate assets, missing descriptions and asset naming issues."
    },

    {
        id: 5,
        page: "multilingual",
        name: "Multilingual QA",
        icon: "文",
        description:
            "Review translations, localization quality and multilingual consistency."
    },

    {
        id: 6,
        page: "taxonomy",
        name: "AI Taxonomy Assistant",
        icon: "◇",
        description:
            "Suggest relevant markets, industries, applications, technologies and brands."
    },

    {
        id: 7,
        page: "governance",
        name: "Content Governance",
        icon: "☷",
        description:
            "Manage content standards, approvals, quality checks and workflows."
    },

    {
        id: 8,
        page: "reporting",
        name: "Reporting & Customer Experience",
        icon: "▥",
        description:
            "Review audit results, operational metrics and customer experience insights."
    }

];


// Application state

const state = {
    currentPage: "dashboard",
    serverOnline: false,
    dashboardHTML: "",
    serverModules: []
};


// Initialize application

document.addEventListener("DOMContentLoaded", () => {

    const workspace =
        document.getElementById("workspace");

    state.dashboardHTML = workspace.innerHTML;

    initializeNavigation();
    initializeMobileMenu();
    initializeAuditForm();

    checkServerHealth();
    loadModules();

    setInterval(checkServerHealth, 30000);

    console.log("QA-Hawk initialized successfully.");

});


// Check backend server status

async function checkServerHealth() {

    const status =
        document.getElementById("server-status");

    try {

        const data = await API.getHealth();

        if (data.success && data.status === "healthy") {

            state.serverOnline = true;

            status.classList.remove("offline");
            status.classList.add("online");

            status.innerHTML = `
                <span class="status-dot"></span>
                Server Online
            `;

        } else {

            throw new Error("Server is not healthy");

        }

    } catch (error) {

        state.serverOnline = false;

        status.classList.remove("online");
        status.classList.add("offline");

        status.innerHTML = `
            <span class="status-dot"></span>
            Server Offline
        `;

    }

}


// Load platform modules

async function loadModules() {

    try {

        const data = await API.getModules();

        if (!data.success ||
            !Array.isArray(data.modules)) {

            throw new Error("Invalid module response");

        }

        state.serverModules = data.modules;

        if (state.currentPage === "dashboard") {
            renderModules();
        }

    } catch (error) {

        const grid =
            document.getElementById("modules-grid");

        if (grid) {
            grid.textContent =
                "Unable to load platform modules.";
        }

    }

}


// Render module cards

function renderModules() {

    const grid =
        document.getElementById("modules-grid");

    const total =
        document.getElementById("total-modules");

    if (!grid || !total) return;

    total.textContent = String(
        state.serverModules.length
    ).padStart(2, "0");

    grid.replaceChildren();

    state.serverModules.forEach(serverModule => {

        const localModule = modules.find(
            item => item.id === serverModule.id
        );

        const card = document.createElement("article");
        card.className = "module-card";

        const heading = document.createElement("h4");
        heading.textContent =
            `${localModule?.icon || "▦"} ${serverModule.name}`;

        const description = document.createElement("p");
        description.textContent =
            localModule?.description ||
            "QA-Hawk platform module.";

        const status = document.createElement("span");
        status.className = "module-status";
        status.textContent = serverModule.status;

        card.append(heading, description, status);

        if (localModule) {

            const button =
                document.createElement("button");

            button.type = "button";
            button.className = "primary-button";
            button.textContent = "Explore Module";

            button.style.display = "block";
            button.style.marginTop = "15px";
            button.style.fontSize = "12px";

            button.addEventListener("click", () => {
                navigateTo(localModule.page);
            });

            card.appendChild(button);

        }

        grid.appendChild(card);

    });

}


// Initialize sidebar navigation

function initializeNavigation() {

    document.querySelectorAll(".nav-item")
        .forEach(button => {

            button.addEventListener("click", () => {

                navigateTo(button.dataset.page);

            });

        });

}


// Navigate between pages

function navigateTo(page) {

    const workspace =
        document.getElementById("workspace");

    const breadcrumb =
        document.getElementById("breadcrumb");

    const selectedModule = modules.find(
        item => item.page === page
    );

    if (page !== "dashboard" && !selectedModule) {
        return;
    }

    state.currentPage = page;

    document.querySelectorAll(".nav-item")
        .forEach(button => {

            const active =
                button.dataset.page === page;

            button.classList.toggle("active", active);

            if (active) {
                button.setAttribute(
                    "aria-current", "page"
                );
            } else {
                button.removeAttribute("aria-current");
            }

        });

    if (page === "dashboard") {

        breadcrumb.textContent =
            "Workspace / Dashboard";

        workspace.innerHTML = state.dashboardHTML;

        initializeAuditForm();

        if (state.serverModules.length) {
            renderModules();
        } else {
            loadModules();
        }

    } else {

        breadcrumb.textContent =
            `Workspace / ${selectedModule.name}`;

        renderModulePage(selectedModule);

    }

    closeMobileMenu();

    window.scrollTo(0, 0);

}


// Render individual module page

function renderModulePage(module) {

    const workspace =
        document.getElementById("workspace");

    workspace.innerHTML = `

        <div class="page-heading">

            <div>

                <h2>${module.name}</h2>

                <p>${module.description}</p>

            </div>

            <span class="version-label">
                Planned
            </span>

        </div>

        <section class="panel">

            <h3>Module Overview</h3>

            <div class="empty-state">

                <div class="empty-icon">
                    ${module.icon}
                </div>

                <h4>Coming Soon</h4>

                <p>
                    This module will be implemented
                    in an upcoming development phase.
                </p>

            </div>

            <button
                class="primary-button"
                id="back-to-dashboard">

                Back to Dashboard

            </button>

        </section>

    `;

    document.getElementById("back-to-dashboard")
        .addEventListener("click", () => {

            navigateTo("dashboard");

        });

}


// Initialize website audit form

function initializeAuditForm() {

    const form =
        document.getElementById("audit-form");

    if (!form) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        const website =
            document.getElementById("website-url");

        const message =
            document.getElementById("audit-message");

        const selectedChecks = Array.from(

            form.querySelectorAll(
                'input[name="checks"]:checked'
            )

        ).map(input => input.value);

        let url;

        try {

            url = new URL(website.value.trim());

            if (!["http:", "https:"]
                .includes(url.protocol)) {

                throw new Error("Invalid protocol");

            }

        } catch (error) {

            message.textContent =
                "Please enter a valid HTTP or HTTPS website URL.";

            return;

        }

        if (selectedChecks.length === 0) {

            message.textContent =
                "Please select at least one audit option.";

            return;

        }

        message.textContent =
            `Audit configuration ready for ${url.hostname}. ` +
            `${selectedChecks.length} checks selected. ` +
            "The scanning engine is not available yet.";

        console.log("Audit configuration:", {

            website: url.href,
            checks: selectedChecks

        });

    });

}


// Mobile sidebar navigation

function initializeMobileMenu() {

    const toggle =
        document.getElementById("menu-toggle");

    const sidebar =
        document.getElementById("sidebar");

    toggle.addEventListener("click", () => {

        const isOpen =
            sidebar.classList.toggle("open");

        toggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });

}


// Close mobile sidebar

function closeMobileMenu() {

    document.getElementById("sidebar")
        .classList.remove("open");

    document.getElementById("menu-toggle")
        .setAttribute("aria-expanded", "false");

}
