'use client';

import { useColumns } from '@/app/hooks/postgres/use-columns';
import { Mapping } from '@/lib/shared/types/mapping.type';
import {
  ArrowRightOutlined,
  DeleteOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Button,
  Col,
  Flex,
  Input,
  Row,
  Select,
  Space,
  Spin,
  Typography,
} from 'antd';
import { useEffect } from 'react';

const { Title, Text } = Typography;

interface Props {
  connectionString: string;
  selectedTable: string;
  mappings: Mapping[];
  setMappings: (val: Mapping[]) => void;
  prevStep: () => void;
  nextStep: () => void;
}

export function MappingStep({
  connectionString,
  selectedTable,
  mappings,
  setMappings,
  prevStep,
  nextStep,
}: Props) {
  const { fetchColumns, columns, loading, error } = useColumns();

  useEffect(() => {
    if (connectionString && selectedTable) {
      fetchColumns(connectionString, selectedTable);
    }
  }, [connectionString, selectedTable, fetchColumns]);

  const addMapping = () => {
    setMappings([...mappings, { sourceColumn: '', targetField: '' }]);
  };

  const updateMapping = (
    index: number,
    field: keyof Mapping,
    value: string
  ) => {
    const newMappings = [...mappings];
    newMappings[index][field] = value;
    setMappings(newMappings);
  };

  const removeMapping = (index: number) => {
    setMappings(mappings.filter((_, i) => i !== index));
  };

  const handleRetry = () => {
    if (connectionString && selectedTable) {
      fetchColumns(connectionString, selectedTable);
    }
  };

  const hasDuplicateTargetFields = () => {
    const targetFields = mappings
      .map((m) => m.targetField)
      .filter((field) => field !== '');
    return new Set(targetFields).size !== targetFields.length;
  };

  const isTargetFieldUsed = (targetField: string, currentIndex: number) => {
    return (
      targetField !== '' &&
      mappings.some((m, i) => i !== currentIndex && m.targetField === targetField)
    );
  };

  return (
    <Flex vertical gap="large">
      <Flex justify="space-between" align="center">
        <Title level={4} style={{ margin: 0 }}>
          Map Fields
        </Title>
        <Button
          type="dashed"
          icon={<PlusOutlined />}
          onClick={addMapping}
          disabled={loading || !!error || columns.length === 0}
        >
          Add Field
        </Button>
      </Flex>

      {loading && (
        <Flex justify="center" align="center" style={{ padding: 40 }}>
          <Spin size="large" />
        </Flex>
      )}

      {error && (
        <Alert
          type="error"
          title="Failed to Load Columns"
          description={error}
          showIcon
          action={
            <Button size="small" onClick={handleRetry}>
              Retry
            </Button>
          }
        />
      )}

      {!loading && !error && columns.length === 0 && (
        <Alert
          type="warning"
          title="No columns found in the selected table"
          showIcon
        />
      )}

      {!loading && !error && mappings.length === 0 && columns.length > 0 && (
        <div
          style={{
            padding: 32,
            textAlign: 'center',
            backgroundColor: '#fafafa',
            border: '1px dashed #d9d9d9',
            borderRadius: 8,
          }}
        >
          <Text type="secondary">No mappings defined yet.</Text>
        </div>
      )}

      {hasDuplicateTargetFields() && (
        <Alert
          type="warning"
          title="Duplicate target fields detected"
          description="Each target field path must be unique. You cannot map multiple columns to the same destination."
          showIcon
        />
      )}

      {!loading && !error && mappings.length > 0 && (
        <Space orientation="vertical" style={{ width: '100%' }} size="middle">
          {mappings.map((mapping, index) => (
            <Row key={index} gutter={16} align="middle">
              <Col span={10}>
                <Select
                  style={{ width: '100%' }}
                  placeholder="Source Column"
                  value={mapping.sourceColumn || undefined}
                  onChange={(val) => updateMapping(index, 'sourceColumn', val)}
                  options={columns.map((col) => ({
                    label: (
                      <Space>
                        {col.name}
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          ({col.type})
                        </Text>
                      </Space>
                    ),
                    value: col.name,
                  }))}
                />
              </Col>
              <Col span={2} style={{ textAlign: 'center' }}>
                <ArrowRightOutlined style={{ color: '#d9d9d9' }} />
              </Col>
              <Col span={10}>
                <Input
                  placeholder="target.path"
                  value={mapping.targetField}
                  status={isTargetFieldUsed(mapping.targetField, index) ? 'warning' : undefined}
                  onChange={(e) =>
                    updateMapping(index, 'targetField', e.target.value)
                  }
                />
              </Col>
              <Col span={2}>
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => removeMapping(index)}
                />
              </Col>
            </Row>
          ))}
        </Space>
      )}

      <Flex justify="space-between" style={{ marginTop: 16 }}>
        <Button onClick={prevStep} size="large">
          Back
        </Button>
        <Button
          type="primary"
          size="large"
          onClick={nextStep}
          disabled={
            loading ||
            !!error ||
            mappings.length === 0 ||
            mappings.some((m) => !m.sourceColumn || !m.targetField) ||
            hasDuplicateTargetFields()
          }
        >
          Preview
        </Button>
      </Flex>
    </Flex>
  );
}
