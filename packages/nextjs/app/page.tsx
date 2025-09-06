import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Shield, Code, Zap, Github } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="container px-4 py-24 mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-4">
            Decentralized Credentialing
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl mb-6">
            Build Credentialing Solutions with <span className="text-primary">Proof Of Me SDK</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
            A powerful Typescript SDK for issuing decentralized credentials Using ENS and Filecoin. Create, issue, and
            verify credentials on the blockchain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/docs">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/studio">Try Studio</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container px-4 py-16 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Proof Of Me SDK?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built for developers who need reliable, decentralized credential management with the power of ENS domains.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Decentralized & Secure</CardTitle>
              <CardDescription>
                Credentials are encrypted and stored on IPFS and referenced using ENS, ensuring decentralization and user ownership of their
                credential data.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Code className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Developer Friendly</CardTitle>
              <CardDescription>
                Simple SDK with comprehensive documentation and examples. Get started in minutes with our intuitive API.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Zap className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Flexible Credentialing</CardTitle>
              <CardDescription>
                Create custom credential types for any use case - from professional certifications to social
                verifications.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Code Example Section */}
      <section className="container px-4 py-16 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Simple to Use</h2>
            <p className="text-muted-foreground">Issue and verify credentials with just a few lines of code</p>
          </div>

          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Quick Example
              </CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                <code className="text-sm font-mono">{`import { ENSCredentialingSDK } from 'ens-credentialing-sdk';

const sdk = new ENSCredentialingSDK();

// Issue a credential
await sdk.issueCredential({
  ensName: 'alice.eth',
  credentialType: 'professional-certification',
  data: {
    title: 'Blockchain Developer',
    issuer: 'TechCorp',
    validUntil: '2025-12-31'
  }
});

// Verify a credential
const isValid = await sdk.verifyCredential(
  'alice.eth',
  'professional-certification'
);`}</code>
              </pre>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container px-4 py-16 mx-auto">
        <Card className="max-w-4xl mx-auto text-center bg-primary/5 border-primary/20">
          <CardHeader className="pb-8">
            <CardTitle className="text-3xl mb-4">Ready to Build?</CardTitle>
            <CardDescription className="text-lg">
              Start building decentralized credentialing solutions today with our comprehensive documentation and
              interactive studio.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/docs">Read Documentation</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/studio">Open Studio</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container px-4 py-8 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Shield className="h-5 w-5 text-primary" />
              <span className="font-semibold">Proof Of Me SDK</span>
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <Link href="/docs" className="hover:text-foreground">
                Documentation
              </Link>
              <Link href="/studio" className="hover:text-foreground">
                Studio
              </Link>
              <Link href="https://github.com/proofofme-ethaccra/proofofme-sdk" className="hover:text-foreground flex items-center gap-1">
                <Github className="h-4 w-4" />
                GitHub
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
