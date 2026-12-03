# Barcode Studio

Generate Code 39 inventory labels with HTML, CSS, vanilla JavaScript and Canvas. Open index.html to run locally. The project has no dependencies.

- Live preview, three bar heights, and PNG export.
- Lowercase letters convert to uppercase. Start and stop markers are added automatically.
- Uses standard Code 39 without the optional Mod 43 checksum. Try the fictional inventory ID INV-2048 with a scanner configured for Code 39 without checksum verification. Keep the white margins when printing.

## GitHub Pages

Upload the three extracted files to the root of a repository named barcode-generator. Configure GitHub Pages to deploy from the main branch and repository root.

Suggested first commit: feat: add Code 39 barcode preview and PNG export
