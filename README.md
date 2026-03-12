# Redis with Node.js (TypeScript)

A small learning project to explore Redis data types using **Node.js + Express + TypeScript**.

## What this project does

The app starts an Express server and demonstrates basic Redis operations:

- **String** example at `GET /redis-string`
  - `SET server "Hello, Redis!"`
  - `GET server`
- **Hash** example at `GET /redis-hash`
  - `HSET user:1 ...`
  - `HGETALL user:1`

## Tech stack

- Node.js
- TypeScript
- Express
- ioredis

## Project structure

```txt
src/
  index.ts                      # Express server + demo routes
  provider/client/redis.client.ts  # Redis client instance
```

## Prerequisites

- Node.js 18+ (recommended)
- Redis server running locally on default port `6379`

If Redis is not running, start it first (for example with Docker):

```bash
docker run --name redis-local -p 6379:6379 redis:7
```

## Installation

```bash
npm install
```

## Run the project

Development mode:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Start compiled code:

```bash
npm start
```

Server runs at:

```txt
http://localhost:3000
```

## API endpoints

### `GET /`
Returns a simple hello message.

### `GET /redis-string`
Writes and reads a Redis string key.

Response:

```txt
Value set in Redis
```

### `GET /redis-hash`
Writes and reads a Redis hash object.

Response:

```txt
Hash set in Redis
```

## Quick test with curl

```bash
curl http://localhost:3000/
curl http://localhost:3000/redis-string
curl http://localhost:3000/redis-hash
```

## Notes

- Redis client is created in `src/provider/client/redis.client.ts` using `new Redis()` (default local connection).
- Current routes call `redis.disconnect()` after each request. For production-style apps, a shared long-lived connection is usually preferred.

## Learning next steps

- Add Redis **List** (`LPUSH`, `LRANGE`) example
- Add Redis **Set** (`SADD`, `SMEMBERS`) example
- Add Redis **TTL** (`SETEX` / `EXPIRE`) caching route
- Add proper error handling with `try/catch`

