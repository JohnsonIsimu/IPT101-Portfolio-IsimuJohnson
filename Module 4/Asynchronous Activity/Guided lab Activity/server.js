const http = require("http");

let currentPort = 3000;

const renderPage = (title, content) => `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${title}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 700px;
          margin: 40px auto;
          padding: 0 20px;
          line-height: 1.6;
          color: #222;
        }
        nav {
          margin-bottom: 24px;
          padding-bottom: 12px;
          border-bottom: 1px solid #ddd;
        }
        nav a {
          margin-right: 12px;
          text-decoration: none;
          color: #0066cc;
          font-weight: bold;
        }
        nav a:hover {
          text-decoration: underline;
        }
      </style>
    </head>
    <body>
      <nav>
        <a href="/">Home</a>
        <a href="/profile">Profile</a>
        <a href="/courses">Courses</a>
      </nav>
      ${content}
    </body>
  </html>
`;

const server = http.createServer((req, res) => {
  const { url } = req;

  if (url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      renderPage(
        "Home",
        `
        <h1>Home Page</h1>
        <p>Welcome to my multi-route Node.js HTTP server.</p>
        `
      )
    );
  } else if (url === "/profile") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      renderPage(
        "Profile",
        `
        <h1>Student Profile</h1>
        <p><strong>Full Name:</strong> Johnson Isimu</p>
        <p><strong>Year / Section:</strong> 2nd Year - BSIT</p>
        <p><strong>Favorite Programming Language:</strong> Python</p>
        <a href="/">Back to Home</a>
        `
      )
    );
  } else if (url === "/courses") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      renderPage(
        "Courses",
        `
        <h1>IT Courses</h1>
        <ul>
          <li>Data Structures and Algorithms</li>
          <li>Web Systems and Technologies 2</li>
          <li>Integrative Programming and Technologies</li>
          <li>Mobile Application Development</li>
        </ul>
        <a href="/">Back to Home</a>
        `
      )
    );
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(
      renderPage(
        "404 Not Found",
        `
        <h1>404 - Page Not Found</h1>
        <p>The requested route does not exist on this server.</p>
        <a href="/">Return Home</a>
        `
      )
    );
  }
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.log(`Port ${currentPort} is busy, trying ${currentPort + 1}...`);
    currentPort++;
    server.listen(currentPort);
  } else {
    throw err;
  }
});

server.listen(currentPort, () => {
  console.log(`Multi-route server running at http://localhost:${currentPort}`);
});
