#!/bin/bash
cd "$(dirname "$0")"
echo "======================================"
echo "  輝玉祭サイト ローカルサーバー起動"
echo "======================================"
echo ""
echo "ブラウザで以下のURLを開いてください:"
echo "  http://localhost:3000"
echo "  http://localhost:3000/admin.html  (管理画面)"
echo ""
echo "終了するにはこのウィンドウを閉じてください"
echo "======================================"
python3 -m http.server 3000
