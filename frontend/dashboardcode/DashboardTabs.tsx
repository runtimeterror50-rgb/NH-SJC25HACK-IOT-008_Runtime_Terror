import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutDashboard, MonitorPlay, BarChart3, History, Shield, Upload, Bell } from "lucide-react";
import OverviewTab from "./tabs/OverviewTab";
import MonitoringTab from "./tabs/MonitoringTab";
import AnalyticsTab from "./tabs/AnalyticsTab";
import HistoryTab from "./tabs/HistoryTab";
import WarrantyTab from "./tabs/WarrantyTab";
import UploadTab from "./tabs/UploadTab";
import AlertTab from "./tabs/AlertTab";

const DashboardTabs = () => {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="grid w-full grid-cols-7 bg-card">
        <TabsTrigger value="overview" className="gap-2">
          <LayoutDashboard className="h-4 w-4" />
          Overview
        </TabsTrigger>
        <TabsTrigger value="monitoring" className="gap-2">
          <MonitorPlay className="h-4 w-4" />
          Live Monitor
        </TabsTrigger>
        <TabsTrigger value="analytics" className="gap-2">
          <BarChart3 className="h-4 w-4" />
          Analytics
        </TabsTrigger>
        <TabsTrigger value="history" className="gap-2">
          <History className="h-4 w-4" />
          History
        </TabsTrigger>
        <TabsTrigger value="alerts" className="gap-2">
          <Bell className="h-4 w-4" />
          Alerts
        </TabsTrigger>
        <TabsTrigger value="warranty" className="gap-2">
          <Shield className="h-4 w-4" />
          Warranty
        </TabsTrigger>
        <TabsTrigger value="upload" className="gap-2">
          <Upload className="h-4 w-4" />
          Upload
        </TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="mt-6">
        <OverviewTab />
      </TabsContent>

      <TabsContent value="monitoring" className="mt-6">
        <MonitoringTab />
      </TabsContent>

      <TabsContent value="analytics" className="mt-6">
        <AnalyticsTab />
      </TabsContent>

      <TabsContent value="history" className="mt-6">
        <HistoryTab />
      </TabsContent>

      <TabsContent value="alerts" className="mt-6">
        <AlertTab />
      </TabsContent>

      <TabsContent value="warranty" className="mt-6">
        <WarrantyTab />
      </TabsContent>

      <TabsContent value="upload" className="mt-6">
        <UploadTab />
      </TabsContent>
    </Tabs>
  );
};

export default DashboardTabs;
