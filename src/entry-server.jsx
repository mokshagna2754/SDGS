import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";
import { allRoutes, headHtml, syllabusDocs } from "./seo.js";
import { preloadSyllabus, syllabusPayload } from "./lib/syllabusContent.js";
import SDGS from "./data.js";

export function render(url) {
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
  const syl = url.startsWith("/syllabus/") ? syllabusPayload(url.split("/")[2]) : "";
  return { html, head: headHtml(url) + syl };
}

export { allRoutes, syllabusDocs, preloadSyllabus, SDGS };
