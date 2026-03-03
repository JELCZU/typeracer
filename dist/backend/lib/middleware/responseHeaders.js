"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.responseHeaders = void 0;
const responseHeaders = (req, res, next) => {
    // Nie cache'uj odpowiedzi
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    // Zezwól na żądania z frontendowej aplikacji
    res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
    res.setHeader("Access-Control-Allow-Credentials", "true");
    // Dozwolone metody HTTP
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    // Dozwolone nagłówki
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    // Obsługa preflight OPTIONS
    if (req.method === "OPTIONS") {
        res.sendStatus(204);
        return;
    }
    next();
};
exports.responseHeaders = responseHeaders;
