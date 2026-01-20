'use client';

import { useTestConnection } from '@/app/hooks/postgres/use-test-connection';
import { Alert, Button, Flex, Input, Typography } from 'antd';

const { Title, Text } = Typography;

interface Props {
  connectionString: string;
  setConnectionString: (val: string) => void;
  nextStep: () => void;
}

export function ConnectionStep({
  connectionString,
  setConnectionString,
  nextStep,
}: Props) {
  const { testConnection, loading, error } = useTestConnection();

  const handleConnect = async () => {
    const success = await testConnection(connectionString);
    if (success) {
      nextStep();
    }
  };

  return (
    <Flex vertical gap="large">
      <div>
        <Title level={4} style={{ marginTop: 0 }}>
          Connect to Postgres
        </Title>
        <Text type="secondary">
          Enter your database connection string to get started. Example:
          postgresql://user:password@localhost:5432/db
        </Text>
      </div>

      <Input
        size="large"
        placeholder="postgresql://..."
        value={connectionString}
        onChange={(e) => setConnectionString(e.target.value)}
        disabled={loading}
        onPressEnter={handleConnect}
        aria-label="Connection String"
      />

      {error && (
        <Alert
          type="error"
          title="Connection Failed"
          description={error}
          showIcon
          action={
            <Button size="small" onClick={handleConnect} disabled={loading}>
              Retry
            </Button>
          }
        />
      )}

      <Flex justify="flex-end">
        <Button
          type="primary"
          size="large"
          onClick={handleConnect}
          loading={loading}
          disabled={!connectionString}
        >
          Connect & Continue
        </Button>
      </Flex>
    </Flex>
  );
}
