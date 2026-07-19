'use strict';

// Custom marked extensions to protect $...$ and $$...$$ from being
// corrupted by the Markdown renderer (emphasis, smartypants).
// Math inside these delimiters is preserved as-is so that
// hexo-filter-mathjax and/or client-side MathJax can process it.

hexo.extend.filter.register('marked:extensions', function(extensions) {
  // Inline math: $...$ (single dollar, not double)
  extensions.push({
    name: 'inlineMath',
    level: 'inline',
    start(src) {
      const idx = src.indexOf('$');
      if (idx !== -1 && src.charAt(idx + 1) !== '$') {
        return idx;
      }
      return -1;
    },
    tokenizer(src) {
      const rule = /^\$([^$\n]+?)\$/;
      const match = rule.exec(src);
      if (match) {
        return {
          type: 'inlineMath',
          raw: match[0],
          text: match[1]
        };
      }
    },
    renderer(token) {
      return '$' + token.text + '$';
    }
  });

  // Display math: $$...$$ (double dollar, can span multiple lines)
  extensions.push({
    name: 'displayMath',
    level: 'block',
    start(src) {
      return src.indexOf('$$');
    },
    tokenizer(src) {
      const rule = /^\$\$([\s\S]+?)\$\$/;
      const match = rule.exec(src);
      if (match) {
        return {
          type: 'displayMath',
          raw: match[0],
          text: match[1].trim()
        };
      }
    },
    renderer(token) {
      return '<p>$$' + token.text + '$$</p>\n';
    }
  });

  return extensions;
});
