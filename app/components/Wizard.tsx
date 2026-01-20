'use client';

import { Mapping } from '@/lib/shared/types/mapping.type';
import { Card, Steps, Typography } from 'antd';
import { useState } from 'react';
import { ConnectionStep } from './ConnectionStep';
import { MappingStep } from './MappingStep';
import { PreviewStep } from './PreviewStep';
import { TableSelectionStep } from './TableSelectionStep';

const { Title } = Typography;

export default function Wizard() {
  const [activeStep, setActiveStep] = useState(0);
  const [connectionString, setConnectionString] = useState('');
  const [selectedTable, setSelectedTable] = useState('');
  const [mappings, setMappings] = useState<Mapping[]>([]);

  const steps = [
    { title: 'Connect Source' },
    { title: 'Select Data' },
    { title: 'Map Fields' },
    { title: 'Preview Output' },
  ];

  const handleNext = () =>
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

  function getStepContent(step: number) {
    switch (step) {
      case 0:
        return (
          <ConnectionStep
            connectionString={connectionString}
            setConnectionString={setConnectionString}
            nextStep={handleNext}
          />
        );
      case 1:
        return (
          <TableSelectionStep
            connectionString={connectionString}
            selectedTable={selectedTable}
            setSelectedTable={setSelectedTable}
            prevStep={handleBack}
            nextStep={handleNext}
          />
        );
      case 2:
        return (
          <MappingStep
            connectionString={connectionString}
            selectedTable={selectedTable}
            mappings={mappings}
            setMappings={setMappings}
            prevStep={handleBack}
            nextStep={handleNext}
          />
        );
      case 3:
        return (
          <PreviewStep
            connectionString={connectionString}
            selectedTable={selectedTable}
            mappings={mappings}
            prevStep={handleBack}
          />
        );
      default:
        return 'Unknown step';
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 20px' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 40 }}>
        Reverse ETL Setup
      </Title>

      <Steps current={activeStep} items={steps} style={{ marginBottom: 40 }} />

      <Card
        variant="borderless"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
      >
        {getStepContent(activeStep)}
      </Card>
    </div>
  );
}
