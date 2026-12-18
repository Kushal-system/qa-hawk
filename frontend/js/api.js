
/* =========================================
   QA-HAWK v0.1.0
   API Communication Layer
========================================= */

"use strict";

const API = {

    // Generic API request
    async request(endpoint, options = {}) {

        try {

            const response = await fetch(endpoint, {
                ...options,
                headers: {
                    "Accept": "application/json",
                    ...options.headers
                },
                signal: options.signal ||
                    AbortSignal.timeout(10000)
            });

            if (!response.ok) {
                throw new Error(
                    `HTTP Error: ${response.status}`
                );
            }

            return await response.json();

        } catch (error) {

            console.error(
                "QA-Hawk API Error:",
                error.message
            );

            throw error;

        }

    },

    // Get application information
    async getApplicationInfo() {

        return this.request("/api/info");

    },

    // Check backend server health
    async getHealth() {

        return this.request("/api/health");

    },

    // Get all platform modules
    async getModules() {

        return this.request("/api/modules");

    }

};
