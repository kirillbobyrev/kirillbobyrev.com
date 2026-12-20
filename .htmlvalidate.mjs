// Lints the built site (npm run lint:html, after hugo --minify).
export default {
  extends: ["html-validate:recommended", "html-validate:a11y"],
  rules: {
    // Hugo's minifier drops optional quotes and void-element slashes.
    "attr-quotes": "off",
    "void-style": ["error", { style: "omit" }],
    "doctype-style": ["error", { style: "lowercase" }],
    // KaTeX positions glyphs with inline styles.
    "no-inline-style": "off",
    // Scrolling table wrappers are named regions, not document sections.
    "prefer-native-element": ["error", { exclude: ["region"] }],
  },
};
