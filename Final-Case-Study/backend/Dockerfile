# PHP 8.3 + Apache
FROM php:8.3-apache

# 1. Install fast PHP extension installer binary
COPY --from=mlocati/php-extension-installer /usr/bin/install-php-extensions /usr/local/bin/

# 2. Install essential packages & PHP extensions in seconds
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    unzip \
    default-mysql-client \
 && install-php-extensions pdo_mysql mysqli mbstring exif pcntl bcmath gd zip \
 && a2enmod rewrite \
 && apt-get clean \
 && rm -rf /var/lib/apt/lists/*

# 3. Install Composer from official image
COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

WORKDIR /var/www/html

# 4. Configure Apache for Laravel
RUN echo '<VirtualHost *:80>' > /etc/apache2/sites-available/000-default.conf \
 && echo '    DocumentRoot /var/www/html/public' >> /etc/apache2/sites-available/000-default.conf \
 && echo '    <Directory /var/www/html/public>' >> /etc/apache2/sites-available/000-default.conf \
 && echo '        AllowOverride All' >> /etc/apache2/sites-available/000-default.conf \
 && echo '        Require all granted' >> /etc/apache2/sites-available/000-default.conf \
 && echo '    </Directory>' >> /etc/apache2/sites-available/000-default.conf \
 && echo '    ErrorLog ${APACHE_LOG_DIR}/error.log' >> /etc/apache2/sites-available/000-default.conf \
 && echo '    CustomLog ${APACHE_LOG_DIR}/access.log combined' >> /etc/apache2/sites-available/000-default.conf \
 && echo '</VirtualHost>' >> /etc/apache2/sites-available/000-default.conf

# 5. Copy & configure entrypoint script
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 80

ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["apache2-foreground"]
