import { Button } from "@/components/ui/button";
import Image from "next/image";
import currenUser from "./module/authentication/actions";
import UserButton from "./module/authentication/components/user-button";

export default async function Home() {
  const User = await currenUser();
  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <UserButton user={User ?? null}/>
    </div>

  );
} 
