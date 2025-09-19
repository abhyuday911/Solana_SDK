import { Wallet } from "@/components/solana/wallet";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col gap-3 items-center justify-center min-h-screen">
      <Wallet />
    </div>
  );
}
