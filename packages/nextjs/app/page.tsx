// "use client";

// import Link from "next/link";
// import type { NextPage } from "next";
// import { useAccount } from "wagmi";
// import { BugAntIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
// import { Address } from "~~/components/scaffold-eth";

// const Home: NextPage = () => {
//   const { address: connectedAddress } = useAccount();

//   return (
//     <>
//       <div className="flex items-center flex-col grow pt-10">
//         <div className="px-5">
//           <h1 className="text-center">
//             <span className="block text-2xl mb-2">Welcome to</span>
//             <span className="block text-4xl font-bold">Scaffold-ETH 2</span>
//           </h1>
//           <div className="flex justify-center items-center space-x-2 flex-col">
//             <p className="my-2 font-medium">Connected Address:</p>
//             <Address address={connectedAddress} />
//           </div>

//           <p className="text-center text-lg">
//             Get started by editing{" "}
//             <code className="italic bg-base-300 text-base font-bold max-w-full break-words break-all inline-block">
//               packages/nextjs/app/page.tsx
//             </code>
//           </p>
//           <p className="text-center text-lg">
//             Edit your smart contract{" "}
//             <code className="italic bg-base-300 text-base font-bold max-w-full break-words break-all inline-block">
//               YourContract.sol
//             </code>{" "}
//             in{" "}
//             <code className="italic bg-base-300 text-base font-bold max-w-full break-words break-all inline-block">
//               packages/hardhat/contracts
//             </code>
//           </p>
//         </div>

//         <div className="grow bg-base-300 w-full mt-16 px-8 py-12">
//           <div className="flex justify-center items-center gap-12 flex-col md:flex-row">
//             <div className="flex flex-col bg-base-100 px-10 py-10 text-center items-center max-w-xs rounded-3xl">
//               <BugAntIcon className="h-8 w-8 fill-secondary" />
//               <p>
//                 Tinker with your smart contract using the{" "}
//                 <Link href="/debug" passHref className="link">
//                   Debug Contracts
//                 </Link>{" "}
//                 tab.
//               </p>
//             </div>
//             <div className="flex flex-col bg-base-100 px-10 py-10 text-center items-center max-w-xs rounded-3xl">
//               <MagnifyingGlassIcon className="h-8 w-8 fill-secondary" />
//               <p>
//                 Explore your local transactions with the{" "}
//                 <Link href="/blockexplorer" passHref className="link">
//                   Block Explorer
//                 </Link>{" "}
//                 tab.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Home;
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
            Decentralized Identity Management
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl mb-6">
            Build Identity Solutions with <span className="text-primary">ENS Credentials</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
            A powerful SDK for attaching decentralized credentials to ENS domains as text records. Create, issue, and
            verify identity credentials on the blockchain.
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
          <h2 className="text-3xl font-bold mb-4">Why ENS Identity SDK?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built for developers who need reliable, decentralized identity management with the power of ENS domains.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Decentralized & Secure</CardTitle>
              <CardDescription>
                Credentials are stored as ENS text records, ensuring decentralization and user ownership of their
                identity data.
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
              <CardTitle>Flexible Credentials</CardTitle>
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
                <code className="text-sm font-mono">{`import { ENSIdentitySDK } from 'ens-identity-sdk';

const sdk = new ENSIdentitySDK();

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
              Start building decentralized identity solutions today with our comprehensive documentation and interactive
              studio.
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
              <span className="font-semibold">ENS Identity SDK</span>
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <Link href="/docs" className="hover:text-foreground">
                Documentation
              </Link>
              <Link href="/studio" className="hover:text-foreground">
                Studio
              </Link>
              <Link href="#" className="hover:text-foreground flex items-center gap-1">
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
