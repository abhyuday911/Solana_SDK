import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import React, { useState } from "react";
import { Button } from "../ui/button";
import {
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import { Input } from "../ui/input";

const SendSol = () => {
  const [address, setAdress] = useState("");
  const { publicKey, sendTransaction } = useWallet();
  const { connection } = useConnection();

  const sendSol = async () => {
    if (!publicKey) {
      console.error("Wallet not connected");
      return;
    }

    try {
      const recipientPubKey = new PublicKey(address);

      const transaction = new Transaction();
      const sendSolInstruction = SystemProgram.transfer({
        fromPubkey: publicKey,
        toPubkey: recipientPubKey,
        lamports: 0.05 * LAMPORTS_PER_SOL,
      });

      transaction.add(sendSolInstruction);

      const signature = await sendTransaction(transaction, connection);
      console.log(`Transaction signature: ${signature}`);
    } catch (error) {
      console.error("Transaction failed", error);
    }
  };
  return (
    <form className="space-y-3">
      <Input
        type="text"
        value={address}
        onChange={(e) => {
          setAdress(e.target.value);
        }}
        placeholder="Wallet Address"
      ></Input>
      <Button type="button" onClick={sendSol} className="w-full">
        Send <b>0.05 devnet sol!</b>
      </Button>
    </form>
  );
};

export default SendSol;
