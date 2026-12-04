import ServicePage, { serviceMetadata } from "../services/ServicePage";
import { SERVICES } from "../services/data";

export const metadata = serviceMetadata(SERVICES.wedding);

export default function WeddingPage() {
  return <ServicePage service={SERVICES.wedding} />;
}
