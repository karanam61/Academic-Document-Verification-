@echo off
echo Starting Academic Authorship DApp Server...
echo.
echo Server will be available at: http://localhost:8000
echo Press Ctrl+C to stop the server
echo.
cd public
npx http-server -p 8000 -c-1

