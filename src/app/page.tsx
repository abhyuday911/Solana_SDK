import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Button className="cursor-pointer hover:scale-103">
        Connect To Wallet!
      </Button>
    </div>
  );
}
