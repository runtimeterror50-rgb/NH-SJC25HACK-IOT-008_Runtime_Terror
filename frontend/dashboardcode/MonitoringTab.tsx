import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";
import { InspectionData, DefectType, DefectSeverity } from "@/types/monitoring";
import MonitoringGrid from "../monitoring/MonitoringGrid";
import { useToast } from "@/hooks/use-toast";

const MonitoringTab = () => {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [inspections, setInspections] = useState<InspectionData[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      const cameraId = Math.floor(Math.random() * 3) + 1;
      const microphoneId = Math.floor(Math.random() * 2) + 1;
      const random = Math.random();
      
      let defectType: DefectType = 'none';
      let severity: DefectSeverity = 'normal';
      let audioSeverity: DefectSeverity = 'normal';
      let logSeverity: DefectSeverity = 'normal';
      
      // 2 defects per minute (every 30 seconds on average)
      if (random < 0.033) { // ~2 per minute
        const defectRandom = Math.random();
        if (defectRandom < 0.5) {
          severity = 'critical';
          defectType = ['screw', 'cable', 'scratch'][Math.floor(Math.random() * 3)] as DefectType;
        } else {
          severity = 'minor';
          defectType = ['screw', 'cable', 'scratch'][Math.floor(Math.random() * 3)] as DefectType;
        }
        
        // Sometimes audio and log also detect issues
        if (Math.random() < 0.3) audioSeverity = severity;
        if (Math.random() < 0.3) logSeverity = severity;
      }

      const newInspection: InspectionData = {
        id: `insp-${Date.now()}-${cameraId}`,
        timestamp: new Date(),
        cameraId,
        microphoneId,
        imageUrl: `https://picsum.photos/seed/${Date.now()}/400/300`,
        defectType,
        severity,
        confidence: 85 + Math.random() * 15,
        audioConfidence: 80 + Math.random() * 20,
        logConfidence: 75 + Math.random() * 25,
        logInput: `System check completed - Status: ${severity}`,
      };
      
      // Check if all three systems detect defect/critical
      const allDetectIssue = (severity === 'critical' || severity === 'minor') && 
                             (audioSeverity === 'critical' || audioSeverity === 'minor') && 
                             (logSeverity === 'critical' || logSeverity === 'minor');
      
      if (allDetectIssue) {
        // Play beep sound for highest alert
        const audioContext = new AudioContext();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.3);
      }

      setInspections(prev => {
        const updated = [newInspection, ...prev.slice(0, 8)];
        
        // Store in localStorage for history
        const stored = JSON.parse(localStorage.getItem('inspection-history') || '[]');
        localStorage.setItem('inspection-history', JSON.stringify([newInspection, ...stored].slice(0, 50)));
        
        return updated;
      });

      if (severity !== 'normal') {
        toast({
          title: `${severity === 'critical' ? 'Critical' : 'Minor'} Defect Detected`,
          description: `Camera ${cameraId}: ${defectType} issue detected`,
          variant: severity === 'critical' ? 'destructive' : 'default',
        });
      }
    }, 3000); // Check every 3 seconds

    return () => clearInterval(interval);
  }, [isMonitoring, toast]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Live Monitoring Feed</CardTitle>
              <CardDescription>Real-time inspection from 3 cameras and 2 microphones</CardDescription>
            </div>
            <Button
              onClick={() => setIsMonitoring(!isMonitoring)}
              variant={isMonitoring ? "destructive" : "default"}
              className="gap-2"
            >
              {isMonitoring ? (
                <>
                  <Pause className="h-4 w-4" />
                  Stop Monitoring
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Start Monitoring
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {!isMonitoring ? (
            <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-12">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Click "Start Monitoring" to begin real-time inspection</p>
              </div>
            </div>
          ) : (
            <MonitoringGrid inspections={inspections} />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default MonitoringTab;
