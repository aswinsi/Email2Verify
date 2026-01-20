import { Navbar } from "@/components/layout/Navbar";
import { useBulkVerify } from "@/hooks/use-verify";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, FileText, Loader2, Table as TableIcon } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { useCallback, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function BulkVerify() {
  const { mutate: uploadCsv, isPending } = useBulkVerify();
  const { user } = useAuth();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [quickPasteEmails, setQuickPasteEmails] = useState<string[]>(Array(10).fill(""));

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
      const base64 = (reader.result as string).split(',')[1];
      uploadCsv(base64);
      setFile(null);
    };
    reader.readAsDataURL(file);
  };

  const handleQuickPaste = (index: number, value: string) => {
      // Check if this is a multi-line paste
    const lines = value.split('\n').map
    if (lines.length > 1) {
      // Multi-line paste - distribute across rows
      const newEmails = [...quickPasteEmails];
      for (let i = 0; i < lines.length && (index + i) < 10; i++) {
        newEmails[index + i] = lines[i];
      }
      setQuickPasteEmails(newEmails);
    } else {
      // Single value - just update this field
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

    const csvContent = "email\n" + validEmails.join("\n");
    const base64 = btoa(csvContent);
    uploadCsv(base64);
  };

  const hasQuickEmails = quickPasteEmails.some(email => email.trim().includes('@'));

  return (
    <div className="min-h-screen bg-background pb-12">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-display font-bold mb-2">Bulk Verification</h1>
          <p className="text-muted-foreground mb-8">Choose a method to verify multiple email addresses at once.</p>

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
    </div>
  );
}
