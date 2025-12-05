"""
Simple Python HTTP server to serve the built Vite frontend.
Run this from the frontend directory: python serve.py
"""
import http.server
import socketserver
import os

PORT = 3000

# Change to dist directory
os.chdir('dist')

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add CORS headers if needed
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def log_message(self, format, *args):
        # Custom logging if needed
        super().log_message(format, *args)

if __name__ == "__main__":
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"Serving frontend at http://localhost:{PORT}")
        print("Press CTRL+C to stop")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped")

