export interface HealthResponse {
  status: string;
  service: string;
  version: string;
  timestamp: string;
  details: {
    database?: string;
    catalog?: string;
    jvm_version?: string;
    active_threads?: number;
    [key: string]: unknown;
  };
}
