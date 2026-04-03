import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useBulkVerify } from "@/hooks/use-verify";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, FileText, Loader2, Table as TableIcon, CheckCircle2, XCircle, Download, Info } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { useCallback, useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";

export default function BulkVerify() {
  const { mutate: uploadCsv, isPending, data: jobResponse } = useBulkVerify();
  const { user } = useAuth();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [quickPasteEmails, setQuickPasteEmails] = useState<string[]>(Array(10).fill(""));
  const [activeJobId, setActiveJobId] = useState<number | null>(null);

  // Poll for job status if we have an active job
  const { data: jobStatus } = useQuery<{
    status: string;
    totalEmails: number;
    processed: number;
    resultUrl?: string;
    deliverableYes: number;
    deliverableNo: number;
    deliverableMaybe: number;
  }>({
    queryKey: ['/api/verify/bulk', activeJobId],
    enabled: !!activeJobId,
    refetchInterval: (query) => {
      const data = query.state.data;
      if (data?.status === 'completed' || data?.status === 'failed') return false;
      return 2000;
    }
  });

  useEffect(() => {
    if ((jobResponse as any)?.jobId) {
      setActiveJobId((jobResponse as any).jobId);
    }
  }, [jobResponse]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      if (acceptedFiles[0].type !== 'text/csv' && !acceptedFiles[0].name.endsWith('.csv')) {
        toast({
          title: "Invalid file type",
          description: "Please upload a CSV file.",
          variant: "destructive"
        });
        return;
      }
      setFile(acceptedFiles[0]);
    }
  }, [toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    maxFiles: 1
  });

  const handleUpload = () => {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const content = reader.result as string;
      const lines = content.split('\n').filter(line => line.trim());
      const emailCount = lines.slice(1).filter(line => line.includes('@')).length;
      
      const maxEmails = (user?.tier === 'starter' || user?.tier === 'onetime') ? 100 : user?.tier === 'pro' ? 1000 : user?.tier === 'ultra' ? 10000 : 10;

      if (emailCount > maxEmails) {
        toast({
          title: "Limit exceeded",
          description: `Your current plan (${user?.tier || 'free'}) allows up to ${maxEmails} emails per bulk job. This file has ${emailCount} emails.`,
          variant: "destructive"
        });
        return;
      }

      const base64 = content.split(',')[1] || btoa(content);
      uploadCsv(base64);
      setFile(null);
    };
    
    if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
  };

  const handleQuickPaste = (index: number, value: string) => {
    const lines = value.split('\n');
    if (lines.length > 1) {
      const newEmails = [...quickPasteEmails];
      for (let i = 0; i < lines.length && (index + i) < 10; i++) {
        newEmails[index + i] = lines[i];
      }
      setQuickPasteEmails(newEmails);
    } else {
      const newEmails = [...quickPasteEmails];
      newEmails[index] = value;
      setQuickPasteEmails(newEmails);
    }
  };

  const startQuickVerify = () => {
    const validEmails = quickPasteEmails.filter(email => email.trim().includes('@'));
    if (validEmails.length === 0) {
      toast({
        title: "No emails entered",
        description: "Please enter at least one valid email address.",
        variant: "destructive"
      });
      return;
    }

    const maxEmails = (user?.tier === 'starter' || user?.tier === 'onetime') ? 100 : user?.tier === 'pro' ? 1000 : user?.tier === 'ultra' ? 10000 : 10;
    if (validEmails.length > maxEmails) {
      toast({
        title: "Limit exceeded",
        description: `Your current plan (${user?.tier || 'free'}) allows up to ${maxEmails} emails per bulk job.`,
        variant: "destructive"
      });
      return;
    }

    const csvContent = "email\n" + validEmails.join("\n");
    const base64 = btoa(csvContent);
    uploadCsv(base64);
  };

  const hasQuickEmails = quickPasteEmails.some(email => email.trim().includes('@'));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-display font-bold mb-2">Bulk Verification</h1>
            <p className="text-muted-foreground mb-8">Choose a method to verify multiple email addresses at once.</p>

            {activeJobId && jobStatus && (
              <Card className="mb-8 border-primary/20 bg-primary/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center justify-between">
                    <span>Job Progress</span>
                    <span className="text-sm font-normal text-muted-foreground uppercase tracking-wider">
                      {jobStatus.status}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span> {jobStatus.totalEmails} Emails</span>
                    </div> 
                    <Progress value={(jobStatus.processed / jobStatus.totalEmails) * 100} className="h-2" />
                    
                    {jobStatus.status === 'completed' && (
                      <div className="space-y-4 pt-2">
                        <div className="flex items-center text-green-600 text-sm font-medium">
                          <CheckCircle2 className="h-4 w-4 mr-2" />
                          Verification complete
                        </div>
                        
                        {/* Deliverability Stats Visualization */}
                        <div className="grid grid-cols-3 gap-3">
                          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-center">
                            <div className="text-2xl font-bold text-green-600" data-testid="stat-yes-count">
                              {jobStatus.deliverableYes}
                            </div>
                            <div className="text-xs text-muted-foreground">Deliverable</div>
                            <div className="text-sm font-medium text-green-600" data-testid="stat-yes-percent">
                              {jobStatus.totalEmails > 0 ? Math.round((jobStatus.deliverableYes / jobStatus.totalEmails) * 100) : 0}%
                            </div>
                          </div>
                          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-center">
                            <div className="text-2xl font-bold text-red-600" data-testid="stat-no-count">
                              {jobStatus.deliverableNo}
                            </div>
                            <div className="text-xs text-muted-foreground">Undeliverable</div>
                            <div className="text-sm font-medium text-red-600" data-testid="stat-no-percent">
                              {jobStatus.totalEmails > 0 ? Math.round((jobStatus.deliverableNo / jobStatus.totalEmails) * 100) : 0}%
                            </div>
                          </div>
                          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 text-center">
                            <div className="text-2xl font-bold text-yellow-600" data-testid="stat-maybe-count">
                              {jobStatus.deliverableMaybe}
                            </div>
                            <div className="text-xs text-muted-foreground">Unknown</div>
                            <div className="text-sm font-medium text-yellow-600" data-testid="stat-maybe-percent">
                              {jobStatus.totalEmails > 0 ? Math.round((jobStatus.deliverableMaybe / jobStatus.totalEmails) * 100) : 0}%
                            </div>
                          </div>
                        </div>

                        {jobStatus.status === 'completed' && (
                          <div className="bg-muted/50 rounded-lg p-3 text-xs text-muted-foreground flex items-center gap-2">
                            <Info className="h-4 w-4 text-blue-500" />
                            Catch-all detection is included in the CSV results. 
                            <span className="text-yellow-600 font-medium ml-1">Yes (Yellow)</span> / 
                            <span className="text-green-600 font-medium ml-1">No (Green)</span>
                          </div>
                        )}

                        <div className="flex justify-end">
                          <Button asChild size="sm" variant="default" className="gap-2">
                            <a href={jobStatus.resultUrl || "#"} download={`results_${activeJobId}.csv`}>
                              <Download className="h-4 w-4" /> Download Results
                            </a>
                          </Button>
                        </div>
                      </div>
                    )}

                    {jobStatus.status === 'failed' && (
                      <div className="flex items-center text-destructive text-sm font-medium pt-2">
                        <XCircle className="h-4 w-4 mr-2" />
                        Job failed. Please try again or contact support.
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            <Tabs defaultValue="upload" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="upload" className="flex items-center gap-2">
                  <UploadCloud className="h-4 w-4" /> CSV Upload
                </TabsTrigger>
                <TabsTrigger value="paste" className="flex items-center gap-2">
                  <TableIcon className="h-4 w-4" /> Quick Paste
                </TabsTrigger>
              </TabsList>

              <TabsContent value="upload">
                <Card className="border-dashed border-2 border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-12">
                    <div 
                      {...getRootProps()} 
                      className={`flex flex-col items-center justify-center text-center cursor-pointer min-h-[200px] ${isDragActive ? 'opacity-50' : ''}`}
                    >
                      <input {...getInputProps()} />
                      {file ? (
                        <div className="flex flex-col items-center">
                          <FileText className="h-16 w-16 text-primary mb-4" />
                          <p className="font-medium text-lg">{file.name}</p>
                          <p className="text-sm text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
                          <Button variant="ghost" className="mt-4 text-destructive hover:text-destructive" onClick={(e) => {
                            e.stopPropagation();
                            setFile(null);
                          }}>
                            Remove
                          </Button>
                        </div>
                      ) : (
                        <>
                          <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                            <UploadCloud className="h-8 w-8 text-primary" />
                          </div>
                          <p className="text-lg font-medium mb-1">
                            {isDragActive ? "Drop CSV here" : "Drag & drop your CSV file"}
                          </p>
                          <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                          <p className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">
                            {user?.tier === 'free' ? "Free tier: max 10 emails" : "CSV format up to 10MB"}
                          </p>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
                <div className="mt-6 flex justify-end">
                  <Button size="lg" disabled={!file || isPending} onClick={handleUpload}>
                    {isPending ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</>
                    ) : (
                      "Start Bulk Verification"
                    )}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="paste">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Paste Grid </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {quickPasteEmails.map((email, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-8 h-9 flex items-center justify-center bg-muted text-muted-foreground text-xs rounded border shrink-0">
                          {idx + 1}
                        </div>
                        <Input
                          placeholder="email@example.com"
                          value={email}
                          onChange={(e) => handleQuickPaste(idx, e.target.value)}
                          className="font-mono text-sm"
                        />
                      </div>
                    ))}
                    <div className="mt-6 flex justify-end">
                      <Button 
                        size="lg" 
                        disabled={!hasQuickEmails || isPending} 
                        onClick={startQuickVerify}
                      >
                        {isPending ? (
                          <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</>
                        ) : (
                          "Verify Grid Emails"
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
