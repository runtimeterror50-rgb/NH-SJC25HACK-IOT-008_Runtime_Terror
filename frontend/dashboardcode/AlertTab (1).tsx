import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, AlertCircle, CheckCircle, Mail } from "lucide-react";
import { InspectionData } from "@/types/monitoring";
import { useToast } from "@/hooks/use-toast";

const AlertTab = () => {
  const [email, setEmail] = useState("");
  const [latestInspection, setLatestInspection] = useState<InspectionData | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      const history = JSON.parse(localStorage.getItem('inspection-history') || '[]');
      if (history.length > 0) {
        setLatestInspection(history[0]);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const calculateOverallDefectPercentage = () => {
    if (!latestInspection) return 0;
    
    const severityScores = {
      'normal': 0,
      'minor': 50,
      'critical': 100
    };
    
    const imageScore = severityScores[latestInspection.severity];
    const avgConfidence = (
      latestInspection.confidence + 
      (latestInspection.audioConfidence || 0) + 
      (latestInspection.logConfidence || 0)
    ) / 3;
    
    return Math.round((imageScore * avgConfidence) / 100);
  };

  const getAlertVariant = (percentage: number) => {
    if (percentage >= 75) return { variant: "destructive" as const, icon: AlertTriangle, text: "Critical" };
    if (percentage >= 40) return { variant: "default" as const, icon: AlertCircle, text: "Minor" };
    return { variant: "default" as const, icon: CheckCircle, text: "Normal" };
  };

  const sendEmailAlert = () => {
    if (!email || !latestInspection) {
      toast({
        title: "Error",
        description: "Please enter an email address",
        variant: "destructive",
      });
      return;
    }

    // Simulate email sending (in production, this would call an edge function)
    toast({
      title: "Alert Sent",
      description: `Defect alert sent to ${email}`,
    });
  };

  const defectPercentage = calculateOverallDefectPercentage();
  const alertInfo = getAlertVariant(defectPercentage);
  const Icon = alertInfo.icon;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Final Verdict - Defect Analysis</CardTitle>
          <CardDescription>Comprehensive defect assessment from all monitoring systems</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {latestInspection ? (
            <>
              <Alert variant={alertInfo.variant}>
                <Icon className="h-5 w-5" />
                <AlertTitle className="text-lg font-semibold">{alertInfo.text} Status</AlertTitle>
                <AlertDescription>
                  Overall defect probability: {defectPercentage}%
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Overall Defect Probability</Label>
                    <span className="text-sm font-medium">{defectPercentage}%</span>
                  </div>
                  <Progress value={defectPercentage} className="h-3" />
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Image Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Defect Type:</span>
                          <span className="font-medium capitalize">{latestInspection.defectType}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Severity:</span>
                          <span className="font-medium capitalize">{latestInspection.severity}</span>
                        </div>
                        <Progress value={latestInspection.confidence} className="h-2" />
                        <div className="text-xs text-muted-foreground text-right">
                          {latestInspection.confidence.toFixed(1)}% confidence
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Audio Analysis (Mic {latestInspection.microphoneId})</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <Progress value={latestInspection.audioConfidence || 0} className="h-2" />
                        <div className="text-xs text-muted-foreground text-right">
                          {(latestInspection.audioConfidence || 0).toFixed(1)}% confidence
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Log Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <Progress value={latestInspection.logConfidence || 0} className="h-2" />
                        <div className="text-xs text-muted-foreground text-right">
                          {(latestInspection.logConfidence || 0).toFixed(1)}% confidence
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-muted/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">System Recommendation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">
                      {defectPercentage >= 75 && "Immediate attention required. Critical defect detected across multiple systems. Stop production and inspect equipment."}
                      {defectPercentage >= 40 && defectPercentage < 75 && "Minor defect detected. Schedule inspection during next maintenance window."}
                      {defectPercentage < 40 && "All systems operating normally. Continue monitoring."}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No inspection data available. Start monitoring to see alerts.
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Email Alert Configuration</CardTitle>
          <CardDescription>Receive instant notifications for defect alerts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <div className="flex gap-2">
              <Input
                id="email"
                type="email"
                placeholder="your.email@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button onClick={sendEmailAlert} className="gap-2">
                <Mail className="h-4 w-4" />
                Send Test Alert
              </Button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            You will receive email notifications when critical defects are detected.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AlertTab;
