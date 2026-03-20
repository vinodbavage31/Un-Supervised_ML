import os

src_dir = r"c:\Users\bavag\Desktop\un-supervised-ML\src"
build_dir = r"c:\Users\bavag\Desktop\un-supervised-ML"

html_files = [
    "head.html",
    "nav.html",
    "hero.html",
    "overview.html",
    "distance.html",
    "scaling.html",
    "kmeans.html",
    "dbscan.html",
    "hierarchical.html",
    "gmm.html",
    "curse.html",
    "pca.html",
    "tsne.html",
    "comparison.html",
    "footer.html"
]

js_files = [
    "hero.js",
    "scaling.js",
    "kmeans.js",
    "dbscan.js",
    "hierarchical.js",
    "gmm.js",
    "curse.js",
    "pca.js",
    "tsne.js",
    "nav.js"
]

def build():
    try:
      with open(os.path.join(src_dir, 'css', 'styles.css'), 'r') as f:
          css = f.read()
          
      js_content = ""
      for file in js_files:
          js_path = os.path.join(src_dir, 'js', file)
          if os.path.exists(js_path):
              with open(js_path, 'r', encoding='utf-8') as f:
                  js_content += f"// --- {file} ---\n" + f.read() + "\n\n"

      html_content = ""
      for file in html_files:
          with open(os.path.join(src_dir, 'html', file), 'r', encoding='utf-8') as f:
              html_content += f.read() + "\n"
              
      # Replace placeholders
      html_content = html_content.replace('/* CSS_PLACEHOLDER */', css)
      html_content = html_content.replace('// JS_PLACEHOLDER', js_content)
      
      out_path = os.path.join(build_dir, 'index.html')
      with open(out_path, 'w', encoding='utf-8') as f:
          f.write(html_content)
          
      print(f"Successfully built {out_path}")
    except Exception as e:
      print(f"Failed to build: {e}")

if __name__ == "__main__":
    build()
