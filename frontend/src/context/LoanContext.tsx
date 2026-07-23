"use client";

import { createContext, useContext, useState } from "react";

type LoanContextType = {
  data: any;
  updateData: (data: any) => void;
};

const LoanContext = createContext<LoanContextType | null>(null);

export const LoanProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState<any>({});

  const updateData = (newData: any) => {
    setData((prev: any) => ({ ...prev, ...newData }));
  };

  return (
    <LoanContext.Provider value={{ data, updateData }}>
      {children}
    </LoanContext.Provider>
  );
};

export const useLoan = () => {
  const context = useContext(LoanContext);

  if (!context) {
    throw new Error("useLoan must be used inside LoanProvider ❌");
  }

  return context;
};