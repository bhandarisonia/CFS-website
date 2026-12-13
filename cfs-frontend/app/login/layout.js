import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Account Login",
  description: "Partner and staff sign-in portal for Crossover Fintech Support.",
  path: "/login",
  noindex: true,
});

export default function LoginLayout({ children }) {
  return children;
}
