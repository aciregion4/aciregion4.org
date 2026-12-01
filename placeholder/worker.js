// Temporary "under construction" page for aciregion4.org.
// Runs as a Cloudflare Worker named "aciregion4-placeholder" in the Region 4 Cloudflare account.
// Retire it (remove its custom domain) once the real site goes live on GitHub Pages.

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ACI Region 4 · Under construction</title>
  <meta name="description" content="The ACI Region 4 website is under construction. Region 4 Happy Birthday Rally, May 12-16, 2027, Tiffin, Ohio.">
  <style>
    :root { --ink:#1f2933; --muted:#5b6475; --accent:#b4232c; --bg:#faf8f4; --card:#ffffff; --line:#e6e1d8; }
    * { box-sizing:border-box; }
    body { margin:0; min-height:100vh; display:flex; flex-direction:column; justify-content:center;
           font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
           color:var(--ink); background:var(--bg); line-height:1.5; }
    main { max-width:40rem; margin:0 auto; padding:3rem 1.25rem 2rem; text-align:center; }
    .kicker { text-transform:uppercase; letter-spacing:.12em; font-size:.85rem; color:var(--muted); margin:0; }
    h1 { font-size:clamp(1.8rem,6vw,2.6rem); line-height:1.15; margin:.5rem 0 .6rem; }
    .lead { font-size:1.15rem; color:var(--muted); margin:0 0 2rem; }
    .card { background:var(--card); border:1px solid var(--line); border-radius:.75rem; padding:1.5rem 1.25rem; }
    .card h2 { font-size:1.3rem; margin:0 0 .25rem; }
    .card p { margin:.15rem 0; }
    .btn { display:inline-block; margin-top:1.1rem; background:var(--accent); color:#fff; text-decoration:none;
           font-weight:600; padding:.75rem 1.6rem; border-radius:.5rem; }
    .btn:focus, .btn:hover { filter:brightness(1.1); }
    footer { text-align:center; font-size:.8rem; color:var(--muted); padding:1rem 1rem 2rem; }
  </style>
</head>
<body>
  <main>
    <p class="kicker">ACI Region 4 · Michigan · Ohio · West Virginia</p>
    <h1>Our new website is under construction</h1>
    <p class="lead">Check back soon for rally details, updates and photos.</p>
    <div class="card">
      <h2>Region 4 Happy Birthday Rally 2027</h2>
      <p><strong>May 12–16, 2027</strong></p>
      <p>Seneca County Fairgrounds · Tiffin, Ohio</p>
      <a class="btn" href="https://www.cognitoforms.com/WBCCIRegion4/_2027Region4RallyRegistration">Register now</a>
    </div>
  </main>
  <footer>ACI Region 4 · aciregion4.org</footer>
</body>
</html>`;

export default {
  async fetch() {
    return new Response(HTML, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=300",
      },
    });
  },
};
