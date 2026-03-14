import { Redis, type RedisOptions } from "ioredis";

const {
  REDIS_URL,
  REDIS_HOST = "127.0.0.1",
  REDIS_PORT = "6379",
  REDIS_PASSWORD,
  REDIS_DB,
  REDIS_CONNECT_TIMEOUT = "10000",
} = process.env;

const parseNumber = (value: string | undefined, fallback: number) => {
  const candidate = Number(value);
  return Number.isNaN(candidate) ? fallback : candidate;
};

const parseOptionalNumber = (value: string | undefined) => {
  if (!value) {
    return undefined;
  }

  const candidate = Number(value);
  return Number.isNaN(candidate) ? undefined : candidate;
};

const baseOptions: RedisOptions = {
  host: REDIS_HOST,
  port: parseNumber(REDIS_PORT, 6379),
  password: REDIS_PASSWORD,
  db: parseOptionalNumber(REDIS_DB),
  connectTimeout: parseNumber(REDIS_CONNECT_TIMEOUT, 10000),
  maxRetriesPerRequest: 3,
  lazyConnect: false,
  enableReadyCheck: true,
};

const attachLogging = (client: Redis) => {
  client.on("connect", () => {
    console.log("[Redis] connected");
  });

  client.on("ready", () => {
    console.log("[Redis] ready");
  });

  client.on("error", (error) => {
    console.error("[Redis] error", error);
  });

  client.on("end", () => {
    console.log("[Redis] connection closed");
  });
};

export const createRedisClient = () => {
  const client = REDIS_URL
    ? new Redis(REDIS_URL, {
        connectTimeout: parseNumber(REDIS_CONNECT_TIMEOUT, 10000),
        maxRetriesPerRequest: 3,
      })
    : new Redis(baseOptions);
  attachLogging(client);
  return client;
};

export const redis = createRedisClient();
