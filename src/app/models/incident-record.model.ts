export interface IncidentRecord {
    id: number;
    projectName: string;
    country: string;
    siteLocation: string;
    riskLevel: string;
    workerCount: number;
    inspectionDate: Date;
    status: string;
}
