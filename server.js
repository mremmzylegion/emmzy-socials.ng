require("dotenv").config();

const http = require("http");
const app = require("./app");

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

server.listen(PORT, () => {
    console.log("====================================");
    console.log("🚀 EMMZY SOCIALS Backend Started");
    console.log(`🌍 Server Running On Port ${PORT}`);
    console.log(`📅 Started: ${new Date().toLocaleString()}`);
    console.log("====================================");
});

server.on("error", (error) => {

    if (error.syscall !== "listen") {
        throw error;
    }

    switch (error.code) {

        case "EACCES":
            console.error("❌ Port requires elevated privileges.");
            process.exit(1);

        case "EADDRINUSE":
            console.error("❌ Port is already in use.");
            process.exit(1);

        default:
            throw error;

    }

});

process.on("SIGINT", () => {

    console.log("\n🛑 Shutting down server...");
    server.close(() => {
        console.log("✅ Server stopped successfully.");
        process.exit(0);
    });

});