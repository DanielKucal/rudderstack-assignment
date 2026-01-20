import { Client } from 'pg';
import 'server-only';

export async function getDbClient(connectionString: string) {
  const client = new Client({
    connectionString,
    connectionTimeoutMillis: 5000,
  });
  await client.connect();
  return client;
}
