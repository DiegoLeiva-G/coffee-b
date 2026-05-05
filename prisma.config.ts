import dotenv from 'dotenv';
import { defineConfig } from 'prisma/config';

enum TEnvironments {
  'prod' = 'prod',
  'dev' = 'dev',
  'local' = 'local',
}

const environments = {
  [TEnvironments.prod]: '.env.prod',
  [TEnvironments.dev]: '.env.dev',
  [TEnvironments.local]: '.env',
};

const migrationPaths = {
  [TEnvironments.prod]: 'prisma/migrations/prod',
  [TEnvironments.dev]: 'prisma/migrations/dev',
  [TEnvironments.local]: 'prisma/migrations/local',
};

const environment = (process.env.NODE_ENV as TEnvironments) || 'local';

const envFile = environments[environment];

dotenv.config({ path: envFile });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: migrationPaths[environment],
  },
  datasource: {
    url: process.env['DATABASE_URL'],
  },
});
