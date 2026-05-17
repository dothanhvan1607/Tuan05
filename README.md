# Tuan05

Repo cho bài tập Tuần 05.

## Nội dung

Các file Docker Compose và app mẫu cho các bài tập trong hình:

- `docker-compose-wordpress.yml`
- `docker-compose-node-mongo.yml`
- `docker-compose-flask-nginx.yml`
- `docker-compose-prometheus-grafana.yml`
- `docker-compose-voting.yml`
- `docker-compose-dev.yml`
- `docker-compose-prod.yml`
- `docker-compose-elastic-kibana.yml`
- `docker-compose-django-celery.yml`
- `docker-compose-nextcloud.yml`
- `docker-compose-traefik.yml`

## Hướng dẫn sử dụng

1. Khởi chạy WordPress + MySQL:
	- `docker compose -f docker-compose-wordpress.yml up -d`
2. Khởi chạy Node.js + MongoDB:
	- `docker compose -f docker-compose-node-mongo.yml up -d`
3. Khởi chạy Flask + Nginx:
	- `docker compose -f docker-compose-flask-nginx.yml up -d`
4. Khởi chạy Prometheus + Grafana:
	- `docker compose -f docker-compose-prometheus-grafana.yml up -d`
5. Khởi chạy voting app:
	- `docker compose -f docker-compose-voting.yml up -d`
6. Chạy môi trường dev/test:
	- `docker compose -f docker-compose-dev.yml up --build`
7. Chạy môi trường prod:
	- `docker compose -f docker-compose-prod.yml up --build`
8. Chạy Elasticsearch + Kibana:
	- `docker compose -f docker-compose-elastic-kibana.yml up -d`
9. Chạy Django + Celery + Redis:
	- `docker compose -f docker-compose-django-celery.yml up --build`
10. Chạy Nextcloud + MariaDB + Redis:
	 - `docker compose -f docker-compose-nextcloud.yml up -d`
11. Chạy Traefik sample:
	 - `docker compose -f docker-compose-traefik.yml up -d`
