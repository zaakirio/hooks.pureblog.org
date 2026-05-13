import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(syntaxHighlight);
  eleventyConfig.addPassthroughCopy("src/assets");

  eleventyConfig.addCollection("hooks", function (collectionApi) {
    return collectionApi.getFilteredByGlob("src/hooks/*.md").sort((a, b) => {
      return (a.data.title ?? '').localeCompare(b.data.title ?? '');
    });
  });

  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
  };
}
