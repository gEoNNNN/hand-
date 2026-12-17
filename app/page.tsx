import { StoreProvider } from "@/components/StoreProvider";
import LandingPage from "@/components/LandingPage";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData />
      <StoreProvider>
        <LandingPage />
      </StoreProvider>
    </>
  );
}
