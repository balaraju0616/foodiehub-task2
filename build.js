const nunjucks = require("nunjucks");
const fs = require("fs");
const path = require("path");

// configure nunjucks
nunjucks.configure("src/templates", { autoescape: true });

// pages to render
const pages = ["index.njk", "about.njk", "contact.njk"];
// ensure dist exists
if (!fs.existsSync("dist")) {
  fs.mkdirSync("dist");
}

pages.forEach((page) => {
  const html = nunjucks.render(page);
  const outputPath = path.join("dist", page.replace(".njk", ".html"));

  fs.writeFileSync(outputPath, html);
  console.log(`✔ Generated: ${outputPath}`);
});