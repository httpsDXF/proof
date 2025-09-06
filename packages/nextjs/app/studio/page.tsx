"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, Copy, Play, Plus, Trash2 } from "lucide-react";

interface CredentialType {
  id: string;
  name: string;
  description: string;
  fields: Array<{
    name: string;
    type: "text" | "number" | "boolean" | "date";
    required: boolean;
  }>;
}

interface IssuedCredential {
  id: string;
  ensName: string;
  credentialType: string;
  data: Record<string, any>;
  issuedAt: number;
}

export default function StudioPage() {
  const { toast } = useToast();
  const [credentialTypes, setCredentialTypes] = useState<CredentialType[]>([
    {
      id: "1",
      name: "email-verification",
      description: "Email verification credential",
      fields: [
        { name: "email", type: "text", required: true },
        { name: "verified", type: "boolean", required: true },
        { name: "verifiedAt", type: "date", required: true },
      ],
    },
    {
      id: "2",
      name: "professional-certification",
      description: "Professional certification credential",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "issuer", type: "text", required: true },
        { name: "level", type: "text", required: false },
        { name: "validUntil", type: "date", required: false },
      ],
    },
  ]);

  const [issuedCredentials, setIssuedCredentials] = useState<IssuedCredential[]>([]);
  const [newCredentialType, setNewCredentialType] = useState({
    name: "",
    description: "",
    fields: [{ name: "", type: "text" as const, required: true }],
  });

  const addField = () => {
    setNewCredentialType(prev => ({
      ...prev,
      fields: [...prev.fields, { name: "", type: "text", required: true }],
    }));
  };

  const removeField = (index: number) => {
    setNewCredentialType(prev => ({
      ...prev,
      fields: prev.fields.filter((_, i) => i !== index),
    }));
  };

  const updateField = (index: number, field: Partial<(typeof newCredentialType.fields)[0]>) => {
    setNewCredentialType(prev => ({
      ...prev,
      fields: prev.fields.map((f, i) => (i === index ? { ...f, ...field } : f)),
    }));
  };

  const createCredentialType = () => {
    if (!newCredentialType.name || !newCredentialType.description) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const newType: CredentialType = {
      id: Date.now().toString(),
      ...newCredentialType,
    };

    setCredentialTypes(prev => [...prev, newType]);
    setNewCredentialType({
      name: "",
      description: "",
      fields: [{ name: "", type: "text", required: true }],
    });

    toast({
      title: "Success",
      description: "Credential type created successfully",
    });
  };

  const issueCredential = (formData: FormData) => {
    const ensName = formData.get("ensName") as string;
    const credentialType = formData.get("credentialType") as string;

    if (!ensName || !credentialType) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const selectedType = credentialTypes.find(t => t.name === credentialType);
    if (!selectedType) return;

    const data: Record<string, any> = {};
    selectedType.fields.forEach(field => {
      const value = formData.get(field.name);
      if (value) {
        data[field.name] = field.type === "boolean" ? value === "true" : value;
      }
    });

    const newCredential: IssuedCredential = {
      id: Date.now().toString(),
      ensName,
      credentialType,
      data,
      issuedAt: Date.now(),
    };

    setIssuedCredentials(prev => [...prev, newCredential]);

    toast({
      title: "Success",
      description: `Credential issued to ${ensName}`,
    });
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Copied",
      description: "Code copied to clipboard",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8 mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Studio</h1>
          <p className="text-xl text-muted-foreground">Create credential types and issue credentials to ENS domains</p>
        </div>

        <Tabs defaultValue="create-types" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="create-types">Create Types</TabsTrigger>
            <TabsTrigger value="playground">Playground</TabsTrigger>
            <TabsTrigger value="issued">Issued Credentials</TabsTrigger>
          </TabsList>

          <TabsContent value="create-types" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Create New Type */}
              <Card>
                <CardHeader>
                  <CardTitle>Create Credential Type</CardTitle>
                  <CardDescription>Define a new credential type with custom fields</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="type-name">Type Name</Label>
                    <Input
                      id="type-name"
                      placeholder="e.g., social-media-verification"
                      value={newCredentialType.name}
                      onChange={e => setNewCredentialType(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>

                  <div>
                    <Label htmlFor="type-description">Description</Label>
                    <Textarea
                      id="type-description"
                      placeholder="Describe what this credential type represents"
                      value={newCredentialType.description}
                      onChange={e => setNewCredentialType(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>

                  <div>
                    <Label>Fields</Label>
                    <div className="space-y-3 mt-2">
                      {newCredentialType.fields.map((field, index) => (
                        <div key={index} className="flex gap-2 items-end">
                          <div className="flex-1">
                            <Input
                              placeholder="Field name"
                              value={field.name}
                              onChange={e => updateField(index, { name: e.target.value })}
                            />
                          </div>
                          <Select
                            value={field.type}
                            onValueChange={value => updateField(index, { type: value as any })}
                          >
                            <SelectTrigger className="w-24">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="text">Text</SelectItem>
                              <SelectItem value="number">Number</SelectItem>
                              <SelectItem value="boolean">Boolean</SelectItem>
                              <SelectItem value="date">Date</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => removeField(index)}
                            disabled={newCredentialType.fields.length === 1}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <Button variant="outline" onClick={addField} className="w-full bg-transparent">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Field
                      </Button>
                    </div>
                  </div>

                  <Button onClick={createCredentialType} className="w-full">
                    Create Credential Type
                  </Button>
                </CardContent>
              </Card>

              {/* Existing Types */}
              <Card>
                <CardHeader>
                  <CardTitle>Existing Types</CardTitle>
                  <CardDescription>Manage your credential types</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {credentialTypes.map(type => (
                      <div key={type.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <Badge variant="outline" className="mb-2">
                              {type.name}
                            </Badge>
                            <p className="text-sm text-muted-foreground">{type.description}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {type.fields.map((field, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {field.name} ({field.type})
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="playground" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Issue Credential Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Issue Credential</CardTitle>
                  <CardDescription>Issue a credential to an ENS domain</CardDescription>
                </CardHeader>
                <CardContent>
                  <form action={issueCredential} className="space-y-4">
                    <div>
                      <Label htmlFor="ensName">ENS Name</Label>
                      <Input id="ensName" name="ensName" placeholder="alice.eth" required />
                    </div>

                    <div>
                      <Label htmlFor="credentialType">Credential Type</Label>
                      <Select name="credentialType" required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select credential type" />
                        </SelectTrigger>
                        <SelectContent>
                          {credentialTypes.map(type => (
                            <SelectItem key={type.id} value={type.name}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Dynamic fields based on selected type */}
                    <div className="space-y-3">
                      <Label>Credential Data</Label>
                      {credentialTypes.length > 0 && (
                        <div className="text-sm text-muted-foreground">
                          Select a credential type to see available fields
                        </div>
                      )}
                    </div>

                    <Button type="submit" className="w-full">
                      <Play className="h-4 w-4 mr-2" />
                      Issue Credential
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Code Preview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Generated Code
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        copyCode(`await sdk.issueCredential({
  ensName: 'alice.eth',
  credentialType: 'email-verification',
  data: {
    email: 'alice@example.com',
    verified: true,
    verifiedAt: new Date().toISOString()
  }
});`)
                      }
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </CardTitle>
                  <CardDescription>SDK code for the credential issuance</CardDescription>
                </CardHeader>
                <CardContent>
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{`await sdk.issueCredential({
  ensName: 'alice.eth',
  credentialType: 'email-verification',
  data: {
    email: 'alice@example.com',
    verified: true,
    verifiedAt: new Date().toISOString()
  }
});`}</code>
                  </pre>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="issued" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Issued Credentials</CardTitle>
                <CardDescription>View all credentials issued in this session</CardDescription>
              </CardHeader>
              <CardContent>
                {issuedCredentials.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No credentials issued yet. Use the playground to issue your first credential.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {issuedCredentials.map(credential => (
                      <div key={credential.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline">{credential.ensName}</Badge>
                              <Badge>{credential.credentialType}</Badge>
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Issued {new Date(credential.issuedAt).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <Separator className="my-2" />
                        <div className="text-sm">
                          <strong>Data:</strong>
                          <pre className="mt-1 bg-muted p-2 rounded text-xs overflow-x-auto">
                            {JSON.stringify(credential.data, null, 2)}
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
