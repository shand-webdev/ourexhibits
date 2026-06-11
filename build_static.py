import os
import shutil
from app import app

def build_static():
    dist_dir = 'dist'
    
    # 1. Clean and recreate dist directory
    if os.path.exists(dist_dir):
        shutil.rmtree(dist_dir)
    os.makedirs(dist_dir)
    
    # 2. Copy the static folder (css, js, images, videos) to dist/static
    if os.path.exists('static'):
        shutil.copytree('static', os.path.join(dist_dir, 'static'))
        print("Copied static folder to dist/static")
    
    # 3. Pages to render and their output files
    pages = [
        ('/', 'index.html'),
        ('/research', 'research.html'),
        ('/philosophy', 'philosophy.html'),
        ('/contact', 'contact.html')
    ]
    
    # Configure application for testing
    app.config['TESTING'] = True
    client = app.test_client()
    
    for route, filename in pages:
        response = client.get(route)
        if response.status_code == 200:
            html = response.data.decode('utf-8')
            
            # Rewrite absolute links to relative
            # E.g. href="/" -> href="index.html"
            html = html.replace('href="/"', 'href="index.html"')
            html = html.replace('href="/research"', 'href="research.html"')
            html = html.replace('href="/philosophy"', 'href="philosophy.html"')
            html = html.replace('href="/contact"', 'href="contact.html"')
            
            # Rewrite absolute assets to relative (so it runs on any path sub-routing)
            # E.g. href="/static/... -> href="static/...
            # E.g. src="/static/... -> src="static/...
            html = html.replace('href="/static/', 'href="static/')
            html = html.replace('src="/static/', 'src="static/')
            
            # Save the compiled file
            out_path = os.path.join(dist_dir, filename)
            with open(out_path, 'w', encoding='utf-8') as f:
                f.write(html)
            print(f"Rendered route '{route}' -> {out_path}")
        else:
            print(f"Failed to render route '{route}': HTTP {response.status_code}")
            exit(1)

    print("\nStatic build complete! Output is located in the 'dist' directory.")

if __name__ == '__main__':
    build_static()
