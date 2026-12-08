docker-compose down -v

Remove-Item -Recurse -Force ../.jekyll-cache

docker-compose up -d
docker-compose ps

Start-Sleep -Seconds 5
docker-compose logs -f tests-jekyll-test-init-1
