import ServicePage, { serviceMetadata } from "../services/ServicePage";
import { SERVICES } from "../services/data";

export const metadata = serviceMetadata(SERVICES.birthday);

export default function BirthdayPage() {
  return <ServicePage service={SERVICES.birthday} />;
}
