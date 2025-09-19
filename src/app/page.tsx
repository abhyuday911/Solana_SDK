import { Wallet } from "@/components/solana/wallet";

export default function Home() {
  return (
    <div className="flex flex-col gap-3 items-center justify-center min-h-screen">
      <Wallet />
    </div>
  );
}
