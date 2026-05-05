import 'dotenv/config';
import { get } from 'env-var';

export const envs = {
  PORT: get('PORT').default(3000).asPortNumber(),
  API_PREFIX: get('API_PREFIX').default('api/v1').asString(),
  DB_URL: get('DB_URL').required().asString(),
  CLIENTS_BASE_URL: get('CLIENTS_BASE_URL').default('http://localhost:5173').asArray(','),
};
