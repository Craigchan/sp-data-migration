import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("policy", "routes/policy.tsx"),
  route("market", "routes/market.tsx"),
  route("commerce", "routes/commerce.tsx"),
  route("risk", "routes/risk.tsx"),
  route("finance", "routes/finance.tsx"),
  route("strategy", "routes/strategy.tsx"),
  route("system", "routes/system.tsx"),
] satisfies RouteConfig;
