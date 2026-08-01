FROM node:22-alpine

WORKDIR /app

COPY package.json bun.lock ./

RUN npm install -g bun
RUN bun install --frozen-lockfile

COPY . .

EXPOSE 3000

CMD ["bun", "run", "dev", "--", "--host", "0.0.0.0", "--port", "3000"]
