import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, CheckCircle, XCircle, Wrench } from "lucide-react";
import { WarrantyInfo } from "@/types/monitoring";

const warranties: WarrantyInfo[] = [
  {
    componentId: "SCREW-A-001",
    componentName: "M8 Hex Bolt - Station A",
    componentType: "screw",
    startDate: new Date("2024-01-15"),
    expiryDate: new Date("2025-01-15"),
    daysRemaining: 78,
    status: "active"
  },
  {
    componentId: "CABLE-B-001",
    componentName: "Power Cable 5mm - Station B",
    componentType: "cable",
    startDate: new Date("2024-03-01"),
    expiryDate: new Date("2024-12-01"),
    daysRemaining: 15,
    status: "expiring"
  },
  {
    componentId: "SCREW-C-002",
    componentName: "M10 Socket Head Cap - Station C",
    componentType: "screw",
    startDate: new Date("2023-11-01"),
    expiryDate: new Date("2024-11-01"),
    daysRemaining: -14,
    status: "expired"
  },
  {
    componentId: "CABLE-A-002",
    componentName: "Data Cable Cat6 - Station A",
    componentType: "cable",
    startDate: new Date("2024-02-10"),
    expiryDate: new Date("2025-02-10"),
    daysRemaining: 103,
    status: "active"
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'active': return <CheckCircle className="h-5 w-5 text-success" />;
    case 'expiring': return <AlertCircle className="h-5 w-5 text-warning" />;
    case 'expired': return <XCircle className="h-5 w-5 text-destructive" />;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'active': return <Badge className="bg-success text-success-foreground">Active</Badge>;
    case 'expiring': return <Badge className="bg-warning text-warning-foreground">Expiring Soon</Badge>;
    case 'expired': return <Badge className="bg-destructive text-destructive-foreground">Expired</Badge>;
  }
};

const WarrantyTab = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Component Warranty Management</CardTitle>
          <CardDescription>Monitor screws and cables warranty status and replacement schedules</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {warranties.map((warranty) => (
              <div
                key={warranty.componentId}
                className="flex items-center justify-between p-4 rounded-lg border bg-card"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-full bg-primary/10">
                    <Wrench className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{warranty.componentName}</p>
                    <p className="text-sm text-muted-foreground">
                      ID: {warranty.componentId} • Type: {warranty.componentType.toUpperCase()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Installed: {warranty.startDate.toLocaleDateString()} • 
                      Expires: {warranty.expiryDate.toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {getStatusBadge(warranty.status)}
                  <span className="text-sm font-medium">
                    {warranty.daysRemaining > 0 
                      ? `${warranty.daysRemaining} days left`
                      : `Expired ${Math.abs(warranty.daysRemaining)} days ago`
                    }
                  </span>
                  {getStatusIcon(warranty.status)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Component Replacement Alerts</CardTitle>
          <CardDescription>Critical notifications requiring immediate action</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {warranties.filter(w => w.status !== 'active').map((warranty) => (
              <Alert
                key={warranty.componentId}
                variant={warranty.status === 'expired' ? 'destructive' : 'default'}
              >
                {warranty.status === 'expired' ? (
                  <XCircle className="h-4 w-4" />
                ) : (
                  <AlertCircle className="h-4 w-4" />
                )}
                <AlertDescription>
                  <p className="font-semibold">
                    {warranty.componentName} - {warranty.componentId}
                  </p>
                  <p className="text-sm mt-1">
                    {warranty.status === 'expired' 
                      ? `⚠️ Component has expired ${Math.abs(warranty.daysRemaining)} days ago. Replace immediately to avoid equipment failure.`
                      : `⏰ Component expiring in ${warranty.daysRemaining} days. Schedule replacement during next maintenance window.`
                    }
                  </p>
                  {warranty.status === 'expired' && (
                    <p className="text-sm mt-2 font-medium">
                      Recommended Action: Order replacement {warranty.componentType} and schedule urgent maintenance.
                    </p>
                  )}
                </AlertDescription>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WarrantyTab;
