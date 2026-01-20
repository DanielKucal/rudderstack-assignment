export type Mapping = {
  sourceColumn: string;
  targetField: string;
};

export interface StepProps {
  nextStep: () => void;
  prevStep: () => void;
  connectionString: string;
  setConnectionString: (val: string) => void;
  selectedTable: string;
  setSelectedTable: (val: string) => void;
  mappings: Mapping[];
  setMappings: (val: Mapping[]) => void;
}
