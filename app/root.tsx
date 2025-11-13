import { Routes, Route } from "react-router-dom";
import "./app.css";
import AppLayout from "~/components/Layout";
import Dashboard from "~/pages/dashboard";
import PolicyCollaboration from "~/pages/policy.collaboration";
import PolicyTemplates from "~/pages/policy.templates";
import PolicyEvaluation from "~/pages/policy.evaluation";
import Market from "~/pages/market.backup";
import Commerce from "~/pages/commerce";
import Risk from "~/pages/risk";
import Finance from "~/pages/finance";
import Strategy from "~/pages/strategy";
import System from "~/pages/system";
import Benefit from "~/pages/benefit";
import BenefitTemplates from "~/pages/benefit.templates";
import BenefitAudit from "~/pages/benefit.audit";
import BenefitPublished from "~/pages/benefit.published";
import ActivityPlanning from "~/pages/market.lifecycle.planning";
import ActivityExecution from "~/pages/market.lifecycle.execution";
import ActivityRecruitment from "~/pages/market.lifecycle.recruitment";
import ActivityEvaluation from "~/pages/market.lifecycle.evaluation";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="policy" element={<PolicyCollaboration />} />
        <Route path="policy/templates" element={<PolicyTemplates />} />
        <Route path="policy/evaluation" element={<PolicyEvaluation />} />
        <Route path="market" element={<Market />} />
        <Route path="market/activities" element={<Market />} />
        <Route path="commerce" element={<Commerce />} />
        <Route path="commerce/content" element={<Commerce />} />
        <Route path="risk" element={<Risk />} />
        <Route path="risk/monitoring" element={<Risk />} />
        <Route path="finance" element={<Finance />} />
        <Route path="finance/settlement" element={<Finance />} />
        <Route path="strategy" element={<Strategy />} />
        <Route path="strategy/reports" element={<Strategy />} />
        <Route path="system" element={<System />} />
        <Route path="system/users" element={<System />} />
        <Route path="benefit" element={<Benefit />} />
        <Route path="benefit/templates" element={<BenefitTemplates />} />
        <Route path="benefit/audit" element={<BenefitAudit />} />
        <Route path="benefit/published" element={<BenefitPublished />} />
        <Route path="market/lifecycle/planning" element={<ActivityPlanning />} />
        <Route path="market/lifecycle/recruitment" element={<ActivityRecruitment />} />
        <Route path="market/lifecycle/execution" element={<ActivityExecution />} />
        <Route path="market/lifecycle/evaluation" element={<ActivityEvaluation />} />
      </Route>
    </Routes>
  );
}
