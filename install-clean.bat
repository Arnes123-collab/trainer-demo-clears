@echo off
echo Fixing npm registry and installing dependencies...
npm config delete proxy
npm config delete https-proxy
npm config set registry https://registry.npmjs.org/
npm cache clean --force
npm install --legacy-peer-deps --registry=https://registry.npmjs.org/
echo.
echo Install finished. Now run: npm run dev
pause
