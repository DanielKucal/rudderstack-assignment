'use client';

import { usePreviewData } from '@/app/hooks/postgres/use-preview-data';
import { Mapping } from '@/lib/shared/types/mapping.type';
import { Alert, Button, Flex, Spin, Typography } from 'antd';
import { useEffect } from 'react';

const { Title } = Typography;

interface Props {
  connectionString: string;
  selectedTable: string;
  mappings: Mapping[];
  prevStep: () => void;
}

export function PreviewStep({
  connectionString,
  selectedTable,
  mappings,
  prevStep,
}: Props) {
  const { fetchPreview, previewData, loading, error } = usePreviewData();

  useEffect(() => {
    if (connectionString && selectedTable && mappings.length > 0) {
      fetchPreview(connectionString, selectedTable, mappings);
    }
  }, [connectionString, selectedTable, mappings, fetchPreview]);

  const handleRetry = () => {
    if (connectionString && selectedTable && mappings.length > 0) {
      fetchPreview(connectionString, selectedTable, mappings);
    }
  };

  return (
    <Flex vertical gap="large">
      <Title level={4} style={{ marginTop: 0 }}>
        Preview Output
      </Title>
      <Alert
        title={
          <span>
            Previewing 3 records from <strong>{selectedTable}</strong> mapped to
            JSON.
          </span>
        }
        type="info"
        showIcon
      />

      {loading ? (
        <Flex justify="center" align="center" style={{ padding: 40 }}>
          <Spin size="large" />
        </Flex>
      ) : error ? (
        <Alert
          title="Failed to Load Preview"
          description={error}
          type="error"
          showIcon
          action={
            <Button size="small" onClick={handleRetry}>
              Retry
            </Button>
          }
        />
      ) : (
        <div
          style={{
            padding: 16,
            backgroundColor: '#1e1e1e',
            color: '#d4d4d4',
            fontFamily: 'monospace',
            maxHeight: 400,
            overflow: 'auto',
            borderRadius: 8,
          }}
        >
          <pre style={{ margin: 0 }}>
            {JSON.stringify(previewData, null, 2)}
          </pre>
        </div>
      )}

      <Flex justify="space-between" style={{ marginTop: 16 }}>
        <Button onClick={prevStep} size="large">
          Back
        </Button>
        <Button
          type="primary"
          size="large"
          onClick={() => alert('Setup Complete!')}
          style={{ backgroundColor: '#52c41a' }}
        >
          Finish Setup
        </Button>
      </Flex>
    </Flex>
  );
}
