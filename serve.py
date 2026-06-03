import http.server, os, sys
port = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
os.chdir('/Users/yskhsi/Desktop/SFsite')
http.server.test(HandlerClass=http.server.SimpleHTTPRequestHandler, port=port, bind='127.0.0.1')
