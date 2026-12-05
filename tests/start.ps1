docker-compose down -v

Remove-Item -Recurse -Force ../.jekyll-cache

docker-compose up -d

for ($i = 1; $i -le 3; $i++) {
    Start-Sleep -Seconds 4
    docker-compose ps
}

docker-compose logs -f
