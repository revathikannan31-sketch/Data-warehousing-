export interface Experiment {
  id: number;
  title: string;
  category: 'ETL' | 'Architecture' | 'Modeling' | 'OLAP/OLTP' | 'Testing';
  objective: string;
  tools: string;
  procedure: string[];
  datasets?: Dataset[];
}

export interface Dataset {
  name: string;
  type: 'CSV' | 'ARFF';
  content: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum Tab {
  MANUAL = 'MANUAL',
  WORKSPACE = 'WORKSPACE',
  DATASETS = 'DATASETS',
  ASSESSMENT = 'ASSESSMENT'
}