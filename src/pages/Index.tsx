import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Download, Folder, Shield, LogOut, Info } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import FolderView from "@/components/FolderView";

const Index = () => {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [showBrowseDocuments, setShowBrowseDocuments] = useState(false);
  const [showLearnMore, setShowLearnMore] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignUp = () => {
    navigate("/auth");
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const handleFolderClick = (folderName: string) => {
    setSelectedFolder(folderName);
  };

  const handleBackToHome = () => {
    setSelectedFolder(null);
    setShowBrowseDocuments(false);
  };

  const handleBrowseDocuments = () => {
    if (!user) {
      navigate("/auth");
      return;
    }
    setShowBrowseDocuments(true);
  };

  const handleLearnMore = () => {
    setShowLearnMore(!showLearnMore);
  };

  const handleBackToBrowse = () => {
    setSelectedFolder(null);
  };

  if (selectedFolder) {
    return <FolderView folderName={selectedFolder} onBack={showBrowseDocuments ? handleBackToBrowse : handleBackToHome} />;
  }

  if (showBrowseDocuments) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary-foreground" />
                </div>
                <h1 className="text-2xl font-bold text-foreground">DOC SAVE MODE</h1>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" onClick={handleBackToHome}>
                  Back to Home
                </Button>
                <span className="text-muted-foreground">Welcome, {user?.email}</span>
                <Button variant="outline" onClick={handleSignOut}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Document Collections */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
              Document Collections
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {['Sarvesh', 'Aravind', 'Muthu', 'Rithesh' ,'Amar'].map((name) => (
                <Card key={name} className="hover:shadow-lg transition-all duration-300 cursor-pointer border-border bg-card group hover:border-primary/20">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                      <Folder className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{name}</CardTitle>
                    <CardDescription>
                      Upload and download files
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      className="w-full" 
                      variant="outline"
                      onClick={() => handleFolderClick(name)}
                    >
                      Open Folder
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">DOC SAVE MODE</h1>
            </div>
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground">Welcome, {user.email}</span>
                <Button variant="outline" onClick={handleSignOut}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button variant="outline" onClick={handleSignUp}>Sign Up</Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background via-card to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-foreground mb-6">
            Professional Document Storage
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Secure, organized, and accessible document management system for teams and individuals
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="px-8" onClick={handleBrowseDocuments}>
              Browse Documents
            </Button>
            <Button size="lg" variant="outline" className="px-8" onClick={handleLearnMore}>
              Learn More
            </Button>
          </div>
          {showLearnMore && (
            <div className="mt-8 max-w-3xl mx-auto bg-card/50 p-6 rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <Info className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div className="space-y-3">
                  <h4 className="text-xl font-semibold text-foreground">About DOC SAVE MODE</h4>
                  <p className="text-muted-foreground">
                    DOC SAVE MODE is a comprehensive document management solution designed for modern teams and individuals. 
                    Our platform provides secure, encrypted storage with role-based access controls to ensure your sensitive 
                    documents remain protected.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <h5 className="font-medium text-foreground mb-2">Key Features:</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• End-to-end encryption</li>
                        <li>• User authentication system</li>
                        <li>• Organized folder structure</li>
                        <li>• Fast upload/download speeds</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-foreground mb-2">Perfect For:</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Teams collaborating remotely</li>
                        <li>• Individual file organization</li>
                        <li>• Secure document sharing</li>
                        <li>• Professional document archiving</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Sign up today to start organizing your documents with enterprise-grade security and seamless accessibility.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            Why Choose DOC SAVE MODE?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card">
              <CardHeader>
                <Shield className="w-12 h-12 text-primary mb-4" />
                <CardTitle>Secure Storage</CardTitle>
                <CardDescription>
                  Enterprise-grade security with encrypted file storage and access controls
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-border bg-card">
              <CardHeader>
                <Folder className="w-12 h-12 text-primary mb-4" />
                <CardTitle>Organized Access</CardTitle>
                <CardDescription>
                  Well-structured folders for easy navigation and document management
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-border bg-card">
              <CardHeader>
                <Download className="w-12 h-12 text-primary mb-4" />
                <CardTitle>Easy Downloads</CardTitle>
                <CardDescription>
                  One-click downloads with support for all major file formats
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-card/50 border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2024 DOC SAVE MODE. Professional document management solution.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
