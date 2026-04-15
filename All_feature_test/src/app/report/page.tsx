import React from "react";
import TransactionalHeader from "@/components/layout/TransactionalHeader";
import IssueForm from "@/components/report/IssueForm";

const ReportPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <TransactionalHeader />
      <main className="pt-16 pb-32">
        <IssueForm />
      </main>
    </div>
  );
};

export default ReportPage;
