import { CategoryLanding, buildLandingMetadata } from "@/shared/components/CategoryLanding";

export const metadata = buildLandingMetadata("ropa-ninos");

export const revalidate = 3600;

export default function Page() {
  return <CategoryLanding slug="ropa-ninos" />;
}
