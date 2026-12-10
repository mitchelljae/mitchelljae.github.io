export default async function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");

  eleventyConfig.addCollection("musicCollection", function(collectionApi) {
    const stripThe = (str) => (str || "").replace(/^the\s+/i, "").trim();
    return collectionApi.getFilteredByGlob("src/music-collection/*.md").sort((a, b) => {
      const artistA = stripThe(a.data.albumartist);
      const artistB = stripThe(b.data.albumartist);
      const artistComparison = artistA.localeCompare(artistB);
      if (artistComparison !== 0) {
        return artistComparison;
      }
      return (Number(a.data.originalyear) || 0) - (Number(b.data.originalyear) || 0);
    });
  });

  eleventyConfig.addCollection("musicLog", function(collectionApi) {
    return collectionApi.getFilteredByGlob("src/music-collection/*.md").sort((a, b) => {
      return b.date - a.date; // Use a.date - b.date for oldest first
    });
  });

  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("en-GB", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  });

  eleventyConfig.addFilter("monthYear", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("en-GB", {
      month: "short",
      year: "numeric",
    });
  });

  return {
    dir: {
      input: "src",
      output: "dist"
    }
  };
};