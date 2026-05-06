import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileImage, FileAudio, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const UploadTab = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [logInput, setLogInput] = useState("");
  const [modelFile, setModelFile] = useState<File | null>(null);
  const [jsonFile, setJsonFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleUpload = () => {
    if (!imageFile || !audioFile || !logInput.trim()) {
      toast({
        title: "Missing Data",
        description: "Please provide image, audio, and log input",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Files uploaded successfully",
      description: "Your files are being processed for analysis",
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload Inspection Data</CardTitle>
          <CardDescription>Upload image, audio, and provide log input for analysis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="image" className="flex items-center gap-2">
                <FileImage className="h-4 w-4" />
                Image File
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="flex-1"
                />
                {imageFile && <Check className="h-4 w-4 text-success" />}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="audio" className="flex items-center gap-2">
                <FileAudio className="h-4 w-4" />
                Audio File
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="audio"
                  type="file"
                  accept="audio/*"
                  onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                  className="flex-1"
                />
                {audioFile && <Check className="h-4 w-4 text-success" />}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="log">Log Input</Label>
            <Textarea
              id="log"
              placeholder="Enter system log data, observations, or status messages..."
              value={logInput}
              onChange={(e) => setLogInput(e.target.value)}
              className="min-h-[120px]"
            />
          </div>

          <Button onClick={handleUpload} className="w-full gap-2">
            <Upload className="h-4 w-4" />
            Process Files
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Model Configuration</CardTitle>
          <CardDescription>Upload TFLite model and JSON mapping files</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="model">TFLite Model File (.tflite)</Label>
            <div className="flex items-center gap-2">
              <Input
                id="model"
                type="file"
                accept=".tflite"
                onChange={(e) => setModelFile(e.target.files?.[0] || null)}
                className="flex-1"
              />
              {modelFile && <Check className="h-4 w-4 text-success" />}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="json">JSON Mapping File (.json)</Label>
            <div className="flex items-center gap-2">
              <Input
                id="json"
                type="file"
                accept=".json"
                onChange={(e) => setJsonFile(e.target.files?.[0] || null)}
                className="flex-1"
              />
              {jsonFile && <Check className="h-4 w-4 text-success" />}
            </div>
          </div>

          <Button 
            onClick={() => {
              toast({
                title: "Configuration updated",
                description: "Model files have been uploaded successfully",
              });
            }}
            variant="secondary"
            className="w-full"
            disabled={!modelFile || !jsonFile}
          >
            Update Model Configuration
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default UploadTab;
