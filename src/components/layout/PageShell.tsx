import React from "react";

import { Navbar } from "./Navbar";
import { Card } from "../ui/card";

interface Props {
  children: React.ReactNode;
}

export const PageShell: React.FC<Props> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Card className="p-6">{children}</Card>
      </main>
    </div>
  );
};
