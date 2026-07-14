// pages/index.tsx or any container component

import PlanSummaryCard from "./PlanSummaryCard";



export default function Summary() {
  const plan = {
    roleName:"Employer_Plan",
    planName: 'Pay-per-Job',
    price: 9.99,
    permissions: [
      'Receive up to 25 job suggestions',
      'Access to AI-generated, industry-specific cover letters',
      'Access to salary benchmarks for roles and locations',
      'Use of "Trial Pilot" — explore new industries and courses',
      'All free tier benefits included',
    ],
  };

  return (
    <main className="max-w-[1306px] mx-auto py-8">
      <PlanSummaryCard {...plan} />
    </main>
  );
}