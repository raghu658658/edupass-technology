FROM node:16-alpine3.11

WORKDIR /usr/src/app

EXPOSE 3000

COPY package*.json ./

RUN npm install

COPY . .

# RUN npm run build
RUN npm run build

CMD ["npm", "run", "start"]