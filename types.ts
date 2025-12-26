
export interface DbConnection {
  name: string;
  dataSource: string;
  initialCatalog: string;
  userId: string;
  status: 'connected' | 'disconnected' | 'error';
}

export interface QueryResult {
  headers: string[];
  rows: any[][];
  executionTime: string;
  rowCount: number;
}

export interface MetricData {
  time: string;
  connections: number;
  cpu: number;
  memory: number;
}
