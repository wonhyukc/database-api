import sql from "mssql";

const requiredEnvVars = ["DB_HOST", "DB_NAME", "DB_USER", "DB_PASSWORD"] as const;

requiredEnvVars.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Environment variable ${key} is required but not set.`);
  }
});

const pool = new sql.ConnectionPool({
  server: process.env.DB_HOST,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 1433,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
});

const poolPromise = pool
  .connect()
  .then((connection) => connection)
  .catch((error) => {
    console.error("Failed to connect to MSSQL database:", error);
    throw error;
  });

export const getConnection = async (): Promise<sql.ConnectionPool> => {
  return poolPromise;
};

export const executeQuery = async <T>(
  query: string,
  configureRequest?: (request: sql.Request) => sql.Request
): Promise<sql.IResult<T>> => {
  const connection = await getConnection();
  const request = connection.request();
  const configuredRequest = configureRequest ? configureRequest(request) : request;
  return configuredRequest.query<T>(query);
};

export default sql;

