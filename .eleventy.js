module.exports = function (eleventyConfig) {
  // Tag di sistema da non mostrare come badge
  const SYSTEM_TAGS = ["post"];

  // Tag riservati ai Quaderni (serie strutturate)
  const SERIES_CODEINTEL_TAG = "serie-codeintel";
  const SERIES_AETHER_TAG = "serie-aether";

  // Helper per creare slug deterministici per le ancore dei titoli
  function slugifyHeading(rawText) {
    return String(rawText || "")
      .replace(/<[^>]*>/g, "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/&[a-z0-9#]+;/gi, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  // Filtro per ottenere solo i tag visibili (esclusi quelli di sistema)
  eleventyConfig.addFilter("displayTags", (tags) => {
    if (!tags) return [];
    return tags.filter((t) => !SYSTEM_TAGS.includes(t));
  });

  // Filtro per recuperare un post da una collection tramite il suo fileSlug
  eleventyConfig.addFilter("findBySlug", (collection, slug) => {
    if (!collection) return null;
    return collection.find((item) => item.fileSlug === slug) || null;
  });

  // Filtro per assegnare la classe colore minerale a ogni tag
  eleventyConfig.addFilter("tagColor", (tag) => {
    const palette = {
      "serie-codeintel": "tag-serie-codeintel",
      "serie-aether":    "tag-serie-aether",
      "ai-pratica":      "tag-ai-pratica",
      "ai-filosofia":    "tag-ai-filosofia",
      "tutorial":        "tag-tutorial",
      "personale":       "tag-personale",
    };
    return palette[tag] || "tag-default";
  });

  // Etichetta editoriale leggibile per i tag
  eleventyConfig.addFilter("tagLabel", (tag) => {
    const labels = {
      "serie-codeintel": "Quaderno CodeIntel",
      "serie-aether":    "Quaderno Aether",
      "ai-pratica":      "IA Pratica",
      "ai-filosofia":    "IA & Filosofia",
      "tutorial":        "Tutorial",
      "personale":       "Personale",
    };
    return labels[tag] || tag;
  });

  // Numero progressivo del saggio estratto dal fileSlug (es. "23-lo-shem" -> "23")
  eleventyConfig.addFilter("postNumber", (fileSlug) => {
    if (!fileSlug) return "";
    const match = String(fileSlug).match(/^(\d+)/);
    return match ? match[1].padStart(2, "0") : "";
  });

  // Stima del tempo di lettura (circa 210 parole/minuto per saggistica tecnica in italiano)
  eleventyConfig.addFilter("readingTime", (htmlContent) => {
    if (!htmlContent) return 1;
    const text = String(htmlContent)
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const words = text ? text.split(" ").length : 0;
    return Math.max(1, Math.round(words / 210));
  });

  // Inietta id deterministici nei tag <h2> e <h3> del contenuto HTML renderizzato
  eleventyConfig.addFilter("withHeadingIds", (htmlContent) => {
    if (!htmlContent) return "";
    const used = new Map();
    return String(htmlContent).replace(
      /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
      (full, tag, attrs, inner) => {
        if (/\bid\s*=/.test(attrs)) return full;
        const base = slugifyHeading(inner) || "sezione";
        const count = used.get(base) || 0;
        used.set(base, count + 1);
        const id = count === 0 ? base : `${base}-${count + 1}`;
        return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
      }
    );
  });

  // Estrae l'indice delle sezioni (<h2>) dal contenuto HTML
  eleventyConfig.addFilter("extractToc", (htmlContent) => {
    if (!htmlContent) return [];
    const items = [];
    const used = new Map();
    const regex = /<h2([^>]*)>([\s\S]*?)<\/h2>/gi;
    let match;
    while ((match = regex.exec(String(htmlContent))) !== null) {
      const attrs = match[1] || "";
      const inner = match[2] || "";
      const cleanText = inner
        .replace(/<[^>]*>/g, "")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .trim();
      if (!cleanText) continue;

      const existingId = attrs.match(/\bid="([^"]+)"/);
      let id;
      if (existingId) {
        id = existingId[1];
      } else {
        const base = slugifyHeading(inner) || "sezione";
        const count = used.get(base) || 0;
        used.set(base, count + 1);
        id = count === 0 ? base : `${base}-${count + 1}`;
      }
      items.push({ id, text: cleanText });
    }
    return items;
  });

  // Trova elemento precedente, successivo e posizione all'interno di una collection ordinata cronologicamente
  eleventyConfig.addFilter("seriesPosition", (collection, currentUrl) => {
    if (!collection || !currentUrl) return null;
    const idx = collection.findIndex((item) => item.url === currentUrl);
    if (idx === -1) return null;
    return {
      index: idx + 1,
      total: collection.length,
      prev: idx > 0 ? collection[idx - 1] : null,
      next: idx < collection.length - 1 ? collection[idx + 1] : null,
    };
  });

  // Collection per ogni tag (usata dalle pagine filtro)
  eleventyConfig.addCollection("tagList", function (collectionApi) {
    const tagsSet = new Set();
    collectionApi.getAll().forEach((item) => {
      (item.data.tags || []).forEach((tag) => {
        if (!SYSTEM_TAGS.includes(tag)) tagsSet.add(tag);
      });
    });
    return [...tagsSet].sort();
  });

  // Copia asset statici (immagini, js) — CSS è gestito da Tailwind CLI
  eleventyConfig.addPassthroughCopy({ "src/assets/avatar.png": "assets/avatar.png" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });

  // Filtri per le date
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateObj).toLocaleDateString("it-IT", options);
  });

  eleventyConfig.addFilter("shortDate", (dateObj) => {
    const options = { day: "2-digit", month: "short", year: "numeric" };
    return new Date(dateObj).toLocaleDateString("it-IT", options);
  });

  eleventyConfig.addFilter("yearOf", (dateObj) => {
    return new Date(dateObj).getFullYear();
  });

  eleventyConfig.addFilter("htmlDateString", (dateObj) => {
    return new Date(dateObj).toISOString().split("T")[0];
  });

  // Ordina tutti i post per data (più recenti prima)
  eleventyConfig.addCollection("post", function (collectionApi) {
    return collectionApi.getFilteredByTag("post").sort((a, b) => b.date - a.date);
  });

  // Ordina tutti i post cronologicamente (dal primo all'ultimo, per navigazione precedente/successivo)
  eleventyConfig.addCollection("postChronological", function (collectionApi) {
    return collectionApi.getFilteredByTag("post").sort((a, b) => a.date - b.date);
  });

  // Collection: post del Quaderno I — Serie CodeIntel (ordine cronologico dei capitoli)
  eleventyConfig.addCollection("serieCodeintel", function (collectionApi) {
    return collectionApi
      .getFilteredByTag("post")
      .filter((p) => (p.data.tags || []).includes(SERIES_CODEINTEL_TAG))
      .sort((a, b) => a.date - b.date);
  });

  // Collection: post del Quaderno II — Serie Aether (ordine cronologico dei capitoli)
  eleventyConfig.addCollection("serieAether", function (collectionApi) {
    return collectionApi
      .getFilteredByTag("post")
      .filter((p) => (p.data.tags || []).includes(SERIES_AETHER_TAG))
      .sort((a, b) => a.date - b.date);
  });

  // Collection: saggi autonomi e note dal mestiere (esclusi i due Quaderni seriali), più recenti prima
  eleventyConfig.addCollection("noteDalMestiere", function (collectionApi) {
    return collectionApi
      .getFilteredByTag("post")
      .filter((p) => {
        const t = p.data.tags || [];
        return !t.includes(SERIES_CODEINTEL_TAG) && !t.includes(SERIES_AETHER_TAG);
      })
      .sort((a, b) => b.date - a.date);
  });

  // Collection: raggruppamento di tutti i post per anno (per l'Indice Generale /blog/)
  eleventyConfig.addCollection("postsByYear", function (collectionApi) {
    const sorted = collectionApi.getFilteredByTag("post").sort((a, b) => b.date - a.date);
    const groups = [];
    const byYear = new Map();
    sorted.forEach((post) => {
      const year = new Date(post.date).getFullYear();
      if (!byYear.has(year)) {
        const group = { year, posts: [] };
        byYear.set(year, group);
        groups.push(group);
      }
      byYear.get(year).posts.push(post);
    });
    return groups;
  });

  // Collection per ogni singolo tag — usata per le pagine /tags/<tag>/
  eleventyConfig.addCollection("postsByTag", function (collectionApi) {
    const result = {};
    collectionApi.getFilteredByTag("post").forEach((item) => {
      (item.data.tags || []).forEach((tag) => {
        if (!SYSTEM_TAGS.includes(tag)) {
          if (!result[tag]) result[tag] = [];
          result[tag].push(item);
        }
      });
    });
    return result;
  });

  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    pathPrefix: "/Journey/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
