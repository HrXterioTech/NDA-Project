const path = require('path')
const fs = require('fs')

const files = [
    "index.html",
    "script.js",
    "styles.css"
];

const dist = path.join(__dirname, "dist");

if (!fs.existsSync(dist)) {
    fs.mkdirSync(dist);
}

files.forEach(file => {
    fs.copyFileSync(
        path.join(__dirname, file),
        path.join(dist, file)
    );
});

console.log("Build completed successfully!");