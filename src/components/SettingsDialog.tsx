import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings, Trash2 } from "lucide-react";
import { storage } from "@/lib/storage";
import { toast } from "sonner";

interface SettingsDialogProps {
  onApiKeyChange: (apiKey: string) => void;
  onAdminApiKeyChange?: (adminApiKey: string) => void;
}

export const SettingsDialog = ({ onApiKeyChange, onAdminApiKeyChange }: SettingsDialogProps) => {
  const [open, setOpen] = useState(false);
  const [apiKey, setApiKey] = useState(storage.getApiKey() || '');
  const [adminApiKey, setAdminApiKey] = useState(storage.getAdminApiKey() || '');

  const handleSave = () => {
    if (!apiKey.trim()) {
      toast.error('Environment API key is required');
      return;
    }
    storage.setApiKey(apiKey);
    storage.setAdminApiKey(adminApiKey);
    onApiKeyChange(apiKey);
    if (onAdminApiKeyChange && adminApiKey) {
      onAdminApiKeyChange(adminApiKey);
    }
    setOpen(false);
    toast.success('Settings saved successfully');
  };

  const handleClearSkipped = () => {
    storage.clearSkippedRequests();
    toast.success('Skipped requests cleared');
    window.location.reload();
  };

  const handleClearApiKey = () => {
    storage.setApiKey('');
    storage.setAdminApiKey('');
    setApiKey('');
    setAdminApiKey('');
    setOpen(false);
    toast.success('API keys cleared. Loading demo data...');
    window.location.reload();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="icon"
          className="rounded-full border-border/50 hover:bg-secondary/50"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-card border-border/50">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Configure your Flagsmith API keys
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="apiKey">Environment API Key</Label>
            <Input
              id="apiKey"
              placeholder="Enter your environment API key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="bg-background border-border/50"
              type="password"
            />
            <p className="text-xs text-muted-foreground">
              Used for feature flags. Get from Environment Settings → API Keys
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="adminApiKey">Admin API Key (Optional)</Label>
            <Input
              id="adminApiKey"
              placeholder="Enter your admin API key"
              value={adminApiKey}
              onChange={(e) => setAdminApiKey(e.target.value)}
              className="bg-background border-border/50"
              type="password"
            />
            <p className="text-xs text-muted-foreground">
              Used for managing change requests. Get from Project Settings → API Keys
            </p>
          </div>

          <div className="space-y-2">
            <Label>API Key Actions</Label>
            <Button
              onClick={handleClearApiKey}
              variant="outline"
              className="w-full border-border/50"
              disabled={!apiKey && !adminApiKey}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All API Keys
            </Button>
          </div>

          <div className="space-y-2">
            <Label>Reset Skipped Requests</Label>
            <Button
              onClick={handleClearSkipped}
              variant="outline"
              className="w-full border-border/50"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Skipped
            </Button>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-gradient-primary">
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
