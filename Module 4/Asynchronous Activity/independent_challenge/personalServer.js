const http = require("http");

const PORT = 4000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Personal Info Server</title>
        <style>
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }

          body {
            font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
            color: #e2e8f0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            position: relative;
            background:
              linear-gradient(rgba(15, 23, 42, 0.68), rgba(15, 23, 42, 0.78)),
              url("https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80")
                center / cover no-repeat fixed;
          }

          .card {
            width: 100%;
            max-width: 560px;
            background: rgba(30, 41, 59, 0.52);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.18);
            border-radius: 16px;
            padding: 32px;
            box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);
            transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          }

          .card:hover {
            transform: translateY(-4px);
            border-color: rgba(56, 189, 248, 0.45);
            box-shadow: 0 28px 56px rgba(0, 0, 0, 0.55);
          }

          h1 {
            font-size: 1.9rem;
            color: #f8fafc;
            margin-bottom: 6px;
          }

          h3 {
            font-size: 1rem;
            font-weight: 600;
            color: #38bdf8;
            letter-spacing: 0.4px;
            margin-bottom: 16px;
          }

          p {
            line-height: 1.6;
            color: #e2e8f0;
            font-size: 0.98rem;
          }

          hr {
            border: none;
            border-top: 1px solid rgba(255, 255, 255, 0.14);
            margin: 22px 0;
          }

          ul {
            list-style: none;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 10px;
          }

          li {
            background: rgba(15, 23, 42, 0.58);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-left: 4px solid #38bdf8;
            border-radius: 10px;
            padding: 10px 14px;
            font-size: 0.92rem;
            color: #f8fafc;
            cursor: default;
            transition: transform 0.22s ease, background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
          }

          li:hover {
            transform: translateY(-2px) translateX(2px);
            background: rgba(56, 189, 248, 0.16);
            border-color: rgba(56, 189, 248, 0.5);
            border-left-color: #7dd3fc;
            box-shadow: 0 8px 20px rgba(14, 165, 233, 0.18);
          }
        </style>
      </head>
      <body>
        <main class="card">
          <h1>Johnson Isimu</h1>
          <h3>BSIT - 2nd Year</h3>
          <p>I am an IT student building web, mobile, and data-driven applications while exploring cybersecurity and data analysis.</p>
          <hr />
          <ul>
            <li>Python & Data Structures</li>
            <li>Web Systems & REST APIs</li>
            <li>Mobile App Development</li>
            <li>Cybersecurity & Data Analysis</li>
          </ul>
        </main>
      </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Personal Info Server running at http://localhost:${PORT}`);
});