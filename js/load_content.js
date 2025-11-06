/**
 * Modern ES6+ Module for Content Loading and Routing
 * Simplistic Machine Learning - Educational Platform
 */

// Initialize syntax highlighting
hljs.initHighlightingOnLoad();

// Configure markdown-it parser with syntax highlighting
const md = window.markdownit({
  langPrefix: "",
  html: true,
  highlight: (str, lang) => {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return `<pre class="hljs"><code>${hljs.highlight(lang, str, true).value}</code></pre>`;
      } catch (error) {
        console.error('Syntax highlighting error:', error);
      }
    }
    return `<pre class="hljs"><code>${md.utils.escapeHtml(str)}</code></pre>`;
  }
});

/**
 * Router function to handle hash-based navigation
 */
function router() {
  // Lazy load view element
  const contentElement = document.getElementById("content-data");

  if (!contentElement) {
    console.error('Content element not found');
    return;
  }

  // Current route URL (removing '#' from hash)
  const url = location.hash.slice(1) || "/";
  render(url.slice(1), contentElement);
}

/**
 * Render markdown content from URL
 * @param {string} url - The content URL to fetch
 * @param {HTMLElement} el - The element to render content into
 */
async function render(url, el) {
  try {
    const response = await fetch(`../content/${url}.md`);

    let content;
    if (response.ok) {
      content = await response.text();
    } else {
      content = `<p class="content-text-loading">ไม่พบหน้าที่ต้องการ</p>`;
    }

    // Render markdown to HTML
    const renderedContent = md.render(content);
    el.innerHTML = renderedContent;

    // Scroll to top (vanilla JS - no jQuery)
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update active menu item
    updateActiveMenuItem(url);
  } catch (error) {
    console.error('Error rendering content:', error);
    el.innerHTML = `<p class="content-text-loading">เกิดข้อผิดพลาดในการโหลดเนื้อหา</p>`;
  }
}

/**
 * Update active menu item in sidebar
 * @param {string} url - The current URL
 */
function updateActiveMenuItem(url) {
  const allMenuItems = document.querySelectorAll('#sideMenu li');
  const activePageLink = document.querySelector(`a[href$="${url}"]`);

  // Remove active class from all items
  allMenuItems.forEach(item => {
    item.classList.remove("activeList");
  });

  // Add active class to current page
  if (activePageLink) {
    activePageLink.parentElement.classList.add("activeList");
  }
}

// Event Listeners
window.addEventListener("hashchange", router);
window.addEventListener("load", router);
