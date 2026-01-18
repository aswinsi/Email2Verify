import { Navbar } from "@/components/layout/Navbar";
import { useBulkVerify } from "@/hooks/use-verify";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UploadCloud, FileText, Loader2, AlertCircle } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { useCallback, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function BulkVerify() {
  const { mutate: uploadCsv, isPending } = useBulkVerify();
  const { user } = useAuth();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      if (acceptedFiles[0].type !== 'text/csv') {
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

  if (user && user.tier === 'free') {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12 flex justify-center">
          <Card className="max-w-md w-full text-center p-8">
            <div className="mx-auto w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="h-6 w-6 text-yellow-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">Upgrade Required</h2>
            <p className="text-muted-foreground mb-6">
              Bulk verification is available on Starter plans and above.
            </p>
            <Button asChild className="w-full">
              <Link href="/pricing">Upgrade Plan</Link>
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-display font-bold mb-2">Bulk Verification</h1>
          <p className="text-muted-foreground mb-8">Upload a CSV file containing a list of emails to verify them in bulk.</p>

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
                      Max 10MB • CSV format
                    </p>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 flex justify-end">
            <Button size="lg" disabled={!file || isPending} onClick={handleUpload}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Uploading...
                </>
              ) : (
                "Start Verification Job"
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
