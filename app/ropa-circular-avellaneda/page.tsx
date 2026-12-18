import { CategoryLanding, buildLandingMetadata } from "@/shared/components/CategoryLanding";

export const metadata = buildLandingMetadata("ropa-circular-avellaneda");

export const revalidate = 3600;

export default function Page() {
  return <CategoryLanding slug="ropa-circular-avellaneda" />;
}
