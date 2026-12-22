wslc-compose down -v

# Remove-Item -Recurse -Force ../.jekyll-cache

wslc-compose up -d
wslc-compose ps

Start-Sleep -Seconds 5
wslc-compose logs -f tests-jekyll-test-init-1
