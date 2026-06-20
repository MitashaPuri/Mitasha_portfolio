"use client";

import { useState } from "react";
import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";

const MainLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Navbar />
      <Sidebar open={open} setOpen={setOpen} />

      <main className="pt-28">
        {children}
      </main>
    </>
  );
};

export default MainLayout;
