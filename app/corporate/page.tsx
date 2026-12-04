import ServicePage, { serviceMetadata } from "../services/ServicePage";
import { SERVICES } from "../services/data";

export const metadata = serviceMetadata(SERVICES.corporate);

export default function CorporatePage() {
  return <ServicePage service={SERVICES.corporate} />;
}
