
export interface DefusalStep {
  explanation: string;
  command: string;
}

export interface DefusalReport {
  riskLevel: 'LOW' | 'MODERATE' | 'CRITICAL';
  analysis: string;
  steps: DefusalStep[];
}

export interface DefusalState {
  isArmed: boolean;
  isDefusing: boolean;
  logInput: string;
  report: DefusalReport | null;
  error: string | null;
}
