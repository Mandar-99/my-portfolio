FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf

# Copy all local files to the Nginx html folder
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 8080