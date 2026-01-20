'use client';

import { useTables } from '@/app/hooks/postgres/use-tables';
import { Alert, Button, Flex, Select, Spin, Typography } from 'antd';
import { useEffect } from 'react';

const { Title } = Typography;

interface Props {
  connectionString: string;
  selectedTable: string;
  setSelectedTable: (val: string) => void;
  prevStep: () => void;
  nextStep: () => void;
}

export function TableSelectionStep({
  connectionString,
  selectedTable,
  setSelectedTable,
  prevStep,
  nextStep,
}: Props) {
  const { fetchTables, tables, loading, error } = useTables();

  useEffect(() => {
    if (connectionString) {
      fetchTables(connectionString);
    }
  }, [connectionString, fetchTables]);

  const handleRetry = () => {
    if (connectionString) {
      fetchTables(connectionString);
    }
  };

  return (
    <Flex vertical gap="large">
      <Title level={4} style={{ marginTop: 0 }}>
        Select Source Table
      </Title>

      {loading ? (
        <Flex justify="center" align="center" style={{ padding: 40 }}>
          <Spin size="large" />
        </Flex>
      ) : error ? (
        <Alert
          type="error"
          title="Failed to Load Tables"
          description={error}
          showIcon
          action={
            <Button size="small" onClick={handleRetry}>
              Retry
            </Button>
          }
        />
      ) : (
        <Select
          size="large"
          style={{ width: '100%' }}
          placeholder="Select a table"
          value={selectedTable || undefined}
          onChange={setSelectedTable}
          options={tables.map((table) => ({ label: table, value: table }))}
        />
      )}

      {tables.length === 0 && !loading && !error && (
        <Alert
          type="warning"
          title="No tables found in public schema."
          showIcon
        />
      )}

      <Flex justify="space-between" style={{ marginTop: 16 }}>
        <Button onClick={prevStep} size="large">
          Back
        </Button>
        <Button
          type="primary"
          size="large"
          onClick={nextStep}
          disabled={!selectedTable}
        >
          Continue
        </Button>
      </Flex>
    </Flex>
  );
}
