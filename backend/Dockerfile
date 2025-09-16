FROM php:8.2-cli

RUN apt-get update && apt-get install -y \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    && docker-php-ext-install pdo_mysql mbstring

WORKDIR /var/www/html

COPY . .

EXPOSE 8000

CMD php -S 0.0.0.0:8000 -t public public/router.php