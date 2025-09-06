import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Zap, Settings } from "lucide-react"

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container px-4 py-8 mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 lg:shrink-0">
            <div className="sticky top-20">
              <nav className="space-y-2">
                <div className="pb-2">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                    Getting Started
                  </h4>
                  <div className="mt-2 space-y-1">
                    <a href="#installation" className="block px-2 py-1 text-sm rounded hover:bg-muted">
                      Installation
                    </a>
                    <a href="#quick-start" className="block px-2 py-1 text-sm rounded hover:bg-muted">
                      Quick Start
                    </a>
                    <a href="#configuration" className="block px-2 py-1 text-sm rounded hover:bg-muted">
                      Configuration
                    </a>
                  </div>
                </div>

                <div className="pb-2">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">API Reference</h4>
                  <div className="mt-2 space-y-1">
                    <a href="#sdk-methods" className="block px-2 py-1 text-sm rounded hover:bg-muted">
                      SDK Methods
                    </a>
                    <a href="#credential-types" className="block px-2 py-1 text-sm rounded hover:bg-muted">
                      Credential Types
                    </a>
                    <a href="#verification" className="block px-2 py-1 text-sm rounded hover:bg-muted">
                      Verification
                    </a>
                  </div>
                </div>

                <div className="pb-2">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Examples</h4>
                  <div className="mt-2 space-y-1">
                    <a href="#examples" className="block px-2 py-1 text-sm rounded hover:bg-muted">
                      Code Examples
                    </a>
                    <a href="#use-cases" className="block px-2 py-1 text-sm rounded hover:bg-muted">
                      Use Cases
                    </a>
                  </div>
                </div>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <div className="mb-8">
                <h1 className="text-4xl font-bold mb-4">Documentation</h1>
                <p className="text-xl text-muted-foreground">Complete guide to building with the ENS Identity SDK</p>
              </div>

              <section id="installation" className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <Code className="h-6 w-6 text-primary" />
                  Installation
                </h2>
                <Card>
                  <CardContent className="pt-6">
                    <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                      <code className="text-sm font-mono">npm install ens-identity-sdk</code>
                    </pre>
                  </CardContent>
                </Card>
              </section>

              <section id="quick-start" className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <Zap className="h-6 w-6 text-primary" />
                  Quick Start
                </h2>
                <Card>
                  <CardContent className="pt-6">
                    <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                      <code className="text-sm font-mono">{`import { ENSIdentitySDK } from 'ens-identity-sdk';

// Initialize the SDK
const sdk = new ENSIdentitySDK({
  provider: window.ethereum, // or your Web3 provider
  network: 'mainnet' // or 'goerli', 'sepolia'
});

// Issue a credential
await sdk.issueCredential({
  ensName: 'alice.eth',
  credentialType: 'email-verification',
  data: {
    email: 'alice@example.com',
    verified: true,
    timestamp: Date.now()
  }
});`}</code>
                    </pre>
                  </CardContent>
                </Card>
              </section>

              <section id="configuration" className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <Settings className="h-6 w-6 text-primary" />
                  Configuration
                </h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">SDK Options</CardTitle>
                      <CardDescription>Configure the SDK with these options</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <Badge variant="outline" className="mb-2">
                            provider
                          </Badge>
                          <p className="text-sm text-muted-foreground">Web3 provider instance (required)</p>
                        </div>
                        <div>
                          <Badge variant="outline" className="mb-2">
                            network
                          </Badge>
                          <p className="text-sm text-muted-foreground">
                            Ethereum network: 'mainnet', 'goerli', 'sepolia'
                          </p>
                        </div>
                        <div>
                          <Badge variant="outline" className="mb-2">
                            gasLimit
                          </Badge>
                          <p className="text-sm text-muted-foreground">Custom gas limit for transactions (optional)</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </section>

              <section id="sdk-methods" className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">SDK Methods</h2>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-mono text-lg">issueCredential(options)</CardTitle>
                      <CardDescription>Issue a new credential to an ENS domain</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <pre className="bg-muted p-4 rounded-lg overflow-x-auto mb-4">
                        <code className="text-sm font-mono">{`await sdk.issueCredential({
  ensName: string,        // ENS domain name
  credentialType: string, // Type of credential
  data: object,          // Credential data
  expiresAt?: number     // Optional expiration timestamp
});`}</code>
                      </pre>
                      <p className="text-sm text-muted-foreground">
                        Returns a transaction hash upon successful issuance.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="font-mono text-lg">verifyCredential(ensName, credentialType)</CardTitle>
                      <CardDescription>Verify if a credential exists and is valid</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <pre className="bg-muted p-4 rounded-lg overflow-x-auto mb-4">
                        <code className="text-sm font-mono">{`const result = await sdk.verifyCredential(
  'alice.eth',
  'email-verification'
);

// Returns: { valid: boolean, data: object, expiresAt: number }`}</code>
                      </pre>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="font-mono text-lg">getCredentials(ensName)</CardTitle>
                      <CardDescription>Get all credentials for an ENS domain</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <pre className="bg-muted p-4 rounded-lg overflow-x-auto mb-4">
                        <code className="text-sm font-mono">{`const credentials = await sdk.getCredentials('alice.eth');

// Returns array of credential objects`}</code>
                      </pre>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="font-mono text-lg">revokeCredential(ensName, credentialType)</CardTitle>
                      <CardDescription>Revoke a previously issued credential</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <pre className="bg-muted p-4 rounded-lg overflow-x-auto mb-4">
                        <code className="text-sm font-mono">{`await sdk.revokeCredential(
  'alice.eth',
  'email-verification'
);`}</code>
                      </pre>
                    </CardContent>
                  </Card>
                </div>
              </section>

              <section id="credential-types" className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">Credential Types</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Built-in Types</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <Badge variant="outline">email-verification</Badge>
                        </li>
                        <li>
                          <Badge variant="outline">social-media</Badge>
                        </li>
                        <li>
                          <Badge variant="outline">professional-certification</Badge>
                        </li>
                        <li>
                          <Badge variant="outline">education-degree</Badge>
                        </li>
                        <li>
                          <Badge variant="outline">identity-document</Badge>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Custom Types</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">
                        Create custom credential types for your specific use case:
                      </p>
                      <pre className="bg-muted p-2 rounded text-xs">
                        <code>my-app-membership</code>
                      </pre>
                    </CardContent>
                  </Card>
                </div>
              </section>

              <section id="examples" className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">Examples</h2>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Email Verification</CardTitle>
                      <CardDescription>Issue and verify email credentials</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                        <code className="text-sm font-mono">{`// Issue email verification
await sdk.issueCredential({
  ensName: 'user.eth',
  credentialType: 'email-verification',
  data: {
    email: 'user@example.com',
    verifiedAt: Date.now(),
    verificationMethod: 'email-link'
  }
});

// Verify email credential
const emailVerified = await sdk.verifyCredential(
  'user.eth',
  'email-verification'
);

if (emailVerified.valid) {
  console.log('Email is verified:', emailVerified.data.email);
}`}</code>
                      </pre>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Professional Certification</CardTitle>
                      <CardDescription>Issue professional credentials with expiration</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                        <code className="text-sm font-mono">{`await sdk.issueCredential({
  ensName: 'developer.eth',
  credentialType: 'professional-certification',
  data: {
    title: 'Certified Blockchain Developer',
    issuer: 'Blockchain Institute',
    level: 'Advanced',
    skills: ['Solidity', 'Web3', 'DeFi']
  },
  expiresAt: Date.now() + (365 * 24 * 60 * 60 * 1000) // 1 year
});`}</code>
                      </pre>
                    </CardContent>
                  </Card>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
