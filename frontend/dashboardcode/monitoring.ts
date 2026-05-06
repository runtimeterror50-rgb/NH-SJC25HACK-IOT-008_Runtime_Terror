export type DefectType = 'screw' | 'cable' | 'scratch' | 'none';
export type DefectSeverity = 'normal' | 'minor' | 'critical';

export interface InspectionData {
  id: string;
  timestamp: Date;
  cameraId: number;
  microphoneId?: number;
  imageUrl: string;
  defectType: DefectType;
  severity: DefectSeverity;
  confidence: number;
  audioConfidence?: number;
  logConfidence?: number;
  logInput?: string;
}

export interface DefectStats {
  screw: number;
  cable: number;
  scratch: number;
  normal: number;
}

export interface WarrantyInfo {
  componentId: string;
  componentName: string;
  componentType: 'screw' | 'cable';
  startDate: Date;
  expiryDate: Date;
  daysRemaining: number;
  status: 'active' | 'expiring' | 'expired';
}
