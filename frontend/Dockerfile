FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
EXPOSE 5173
CMD ["node","-e","console.log('Frontend placeholder: run Vite locally for dev')"]
