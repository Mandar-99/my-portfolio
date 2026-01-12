FROM nginx:alpine
# Copy all local files to the Nginx html folder
COPY . /usr/share/nginx/html
EXPOSE 80