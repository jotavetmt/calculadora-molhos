FROM nginx:alpine
COPY index.html calculo.js /usr/share/nginx/html/
EXPOSE 80
