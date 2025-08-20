import { Footer, Header } from "compositions";
import { AllProviders } from "data";
import { Demo } from "./examples/Demo";
import { FAQs } from "./examples/FAQs";
import { PanelSections } from "./examples/PanelSections";
import { PricingGrid } from "./examples/PricingGrid";
import { ProductDetails } from "./examples/ProductDetails";
import { ProductGrid } from "./examples/ProductGrid";
import { ToastDemo } from "./examples/ToastDemo";
import { WelcomeHero } from "./examples/WelcomeHero";
import { SdsToastContainer } from "./ui/primitives/Toast";

function App() {
  return (
    <AllProviders>
      <Header />
      <ToastDemo />
      <Demo />
      <WelcomeHero />
      <PanelSections />
      <PricingGrid />
      <FAQs />
      <ProductDetails />
      <ProductGrid />
      <Footer />

      {/* Toast Container - Required for toasts to work */}
      <SdsToastContainer />
    </AllProviders>
  );
}

export default App;
