#!/usr/bin/env bash
set -e

echo "Deployment has started..."

docker compose -p taskflow-prod -f compose.production.yml pull api

docker compose -p taskflow-prod -f compose.production.yml up -d --force-recreate api


healthy=false

for attempt in {1..10}; do

    echo "Health check attempt: $attempt"

    if curl -fsS http://localhost:3002/health; then
        healthy=true
        break
    fi

    echo "Application not ready yet. Retrying in 2 seconds..."
    sleep 2

done

if [ "$healthy" = true ]; then
    echo "Application is healthy!"
    echo "Deployment completed successfully!"
else
    echo "Deployment failed: Application is not responding!"
    exit 1
fi