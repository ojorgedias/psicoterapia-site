import { writeFileSync, mkdirSync, readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const ROUTES = [
  // Páginas reais do site
  "/",
  "/politica-privacidade",
  "/obrigado",
  "/termos-uso",
  "/superar-uma-relacao",
];

const distDir = resolve(__dirname, "dist");
const indexHtml = resolve(distDir, "index.html");

try {
  const htmlContent = readFileSync(indexHtml, "utf-8");

  ROUTES.forEach(route => {
    const routePath = resolve(distDir, route === "/" ? "" : route.substring(1));

    if (route === "/") {
      // Skip root - already exists as index.html
      console.log(`✓ Pré-renderizado: ${route} (root)`);
    } else {
      mkdirSync(routePath, { recursive: true });
      let routeHtml = htmlContent;

      if (route === "/superar-uma-relacao") {
        routeHtml = routeHtml
          .replace(
            /<title>[\s\S]*?<\/title>/i,
            "<title>Afinal, o que significa superar uma relação? | Jorge Dias</title>"
          )
          .replace(
            /<meta\s+name="robots"[\s\S]*?\/>/i,
            '<meta name="robots" content="noindex, nofollow, noarchive" />'
          )
          .replace(
            /<meta\s+name="description"[\s\S]*?\/>/i,
            '<meta name="description" content="Um material psicoeducativo, em primeira pessoa, sobre relações difíceis, saudade, responsabilidade e elaboração — sem diagnósticos ou promessas milagrosas." />'
          );
      }

      writeFileSync(resolve(routePath, "index.html"), routeHtml);
      console.log(`✓ Pré-renderizado: ${route}`);
    }
  });

  console.log(`\n✓ Total de rotas pré-renderizadas: ${ROUTES.length}`);
} catch (error) {
  console.error("Erro ao pré-renderizar rotas:", error.message);
  process.exit(1);
}
