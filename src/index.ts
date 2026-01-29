import { connectDatabase, disconnectDatabase } from '@database/prisma';
import { createApp } from './app';

const PORT = process.env.EXPRESS_PORT;

async function startServer() {
  await connectDatabase();

  const app = createApp();

  const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

  process.on('SIGTERM', async () => {
    server.close();
    await disconnectDatabase();
    process.exit(0);
  });
  process.on('unhandledRejection', (reason) => {
    console.error('Unhandled rejection:', reason);
    process.exit(1);
  });

  process.on('uncaughtException', (error) => {
    console.error('Uncaught exception:', error);
    process.exit(1);
  });
}

startServer();
