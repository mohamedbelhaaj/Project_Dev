# Étape de build Angular
FROM node:22-alpine AS angular

WORKDIR /app

# Copier les fichiers de configuration d'abord (meilleur caching)
COPY package*.json ./
RUN npm ci --only=production

# Copier le reste du code source
COPY . .

# Étape de déploiement Apache
FROM httpd:alpine3.15

# Copier les fichiers built Angular
COPY --from=angular /app/dist/project_dev/ /usr/local/apache2/htdocs/

# Optionnel: Copier une configuration Apache personnalisée
# COPY httpd.conf /usr/local/apache2/conf/httpd.conf

EXPOSE 80

CMD ["httpd-foreground"]