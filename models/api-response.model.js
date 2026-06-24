"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderResponse = renderResponse;
//   //Step 2 Write the Renderer
function renderResponse(response, formatter) {
    // TODO: Handle all three states with a switch on response.status.
    // "loading" → return "Loading..."
    // "success" → call the formatter with response.data
    // "error" → return a string with the statusCode and message
    switch (response.status) {
        case "loading":
            return "Loading...";
        case "success":
            return formatter(response.data);
        case "error":
            return `Error ${response.statusCode}: ${response.message}`;
    }
}
