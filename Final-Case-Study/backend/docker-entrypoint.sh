#!/bin/bash
set -e

cd /var/www/html

export COMPOSER_PROCESS_TIMEOUT=2000

# 1. Initialize .env if missing
if [ ! -f .env ]; then
    echo "==> Creating .env file from .env.example..."
    cp .env.example .env
fi

# 2. Install Composer dependencies if vendor directory is absent
if [ ! -f "vendor/autoload.php" ]; then
    echo "==> Installing Composer dependencies (this runs once)..."
    composer install --no-interaction --prefer-dist --optimize-autoloader
fi

# 3. Generate APP_KEY if not already set
if ! grep -q "^APP_KEY=base64:" .env 2>/dev/null; then
    echo "==> Generating Laravel APP_KEY..."
    php artisan key:generate --force
fi

# 4. Set directory permissions for Laravel storage & cache
chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache 2>/dev/null || true
chmod -R 775 /var/www/html/storage /var/www/html/bootstrap/cache 2>/dev/null || true

# 5. Wait for MySQL to accept connections
echo "==> Waiting for MySQL database (${DB_HOST:-db}:${DB_PORT:-3306}) to be ready..."
MAX_TRIES=30
COUNT=0
while [ $COUNT -lt $MAX_TRIES ]; do
    if php -r "try { new PDO('mysql:host=' . getenv('DB_HOST') . ';port=' . getenv('DB_PORT') . ';dbname=' . getenv('DB_DATABASE'), getenv('DB_USERNAME'), getenv('DB_PASSWORD')); exit(0); } catch (Exception \$e) { exit(1); }" 2>/dev/null; then
        echo "==> MySQL database is ready!"
        break
    fi
    COUNT=$((COUNT + 1))
    echo "==> Waiting for database... ($COUNT/$MAX_TRIES)"
    sleep 2
done

# 6. Run database migrations and seed the initial dataset
echo "==> Running migrations and dataset seeders..."
php artisan migrate --force --seed || echo "==> Notice: Migrations or seeds already applied."

# 7. Execute main container command (Apache)
echo "==> Starting Apache web server..."
exec "$@"
