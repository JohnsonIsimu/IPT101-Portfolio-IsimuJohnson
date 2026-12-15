// File: server.js (Multi-Route HTML & JSON Server with Navigation) | Run: node server.js
const http = require("http");

// Shared navigation bar & basic styling for all HTML pages
const renderPage = (title, content) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 700px; margin: 40px auto; padding: 0 20px; line-height: 1.6; }
    nav { background: #f4f4f4; padding: 12px 16px; border-radius: 6px; margin-bottom: 24px; }
    nav a { margin-right: 15px; text-decoration: none; color: #0066cc; font-weight: bold; }
    nav a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
    <a href="/api/status">API Status (JSON)</a>
    <a href="/nonexistent">Test 404</a>
  </nav>
  <main>
    ${content}
  </main>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(renderPage(
      "Home",
      "<h1>Welcome to My Node.js Web Server</h1><p>Use the navigation bar above to switch between pages.</p>"
    ));
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(renderPage(
      "About",
      "<h1>About This Server</h1><p>Built by a 2nd-Year BSIT Student.</p>"
    ));
  } else if (req.url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(renderPage(
      "Contact",
      "<h1>Contact</h1><p>Email: student@university.edu.ph</p>"
    ));
  } else if (req.url === "/api/status") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ server: "Node.js", module: 4, online: true }));
  } else {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(renderPage(
      "404 Not Found",
      `<h1>404 Page Not Found</h1><p>The path <strong>${req.url}</strong> does not exist.</p>`
    ));
  }
});

server.listen(3000, () => console.log("Multi-route server running at http://localhost:3000"));
