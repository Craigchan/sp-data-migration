import type { Route } from "./+types/home";
import Dashboard from "./dashboard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "苏新消费数据中枢平台" },
    { name: "description", content: "政府管理端 - 消费数据分析和政策管理平台" },
  ];
}

export default function Home() {
  return <Dashboard />;
}
