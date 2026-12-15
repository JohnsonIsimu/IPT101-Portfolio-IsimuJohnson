const http = require("http");
// import http module

const server = http.createServer((req, res) => {
    // request callback
    res.writeHead(200, { "Content-Type": "text/html" });
    // respond header set to HTML so styling works

    setTimeout(() => {
        res.end('<p style="color: red;">hello from my node.js server!</p>');
        // response in red font
    }, 5000);
});

server.listen(3000, () => {
    // port 3000
    console.log("Server is running at http://localhost:3000");
});
