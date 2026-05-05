import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { envs } from './core';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix(envs.API_PREFIX);

  app.enableCors({
    origin: envs.CLIENTS_BASE_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  await app.listen(envs.PORT);

  console.log(`Server running on port ${envs.PORT}`);
}

void bootstrap();
