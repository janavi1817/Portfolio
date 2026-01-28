import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <div className="text-center space-y-8 border border-destructive/50 p-12 bg-destructive/5">
        <AlertTriangle className="w-24 h-24 text-destructive mx-auto animate-pulse" />
        
        <div>
          <h1 className="text-8xl font-black font-display text-destructive mb-2">404</h1>
          <h2 className="text-2xl font-mono text-white">SYSTEM_FAILURE</h2>
        </div>
        
        <p className="text-muted-foreground font-mono max-w-md mx-auto">
          The requested data segment could not be located in the matrix. 
          The link may be broken or the signal was lost.
        </p>

        <Link href="/">
          <button className="px-8 py-3 bg-destructive text-white font-bold font-mono hover:bg-destructive/80 transition-colors">
            RETURN_HOME
          </button>
        </Link>
      </div>
    </div>
  );
}
