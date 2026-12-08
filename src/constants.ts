import type { MeavoAppKey } from "./types";

export { isExternalHref, resolveGatewayUrl } from "./gateway-url";

export const APP_FALLBACK_LABELS: Record<MeavoAppKey, string> = {
  gateway: "Gateway",
  hols: "Vacation Tracker",
  assembly: "Assembly",
  sales: "Sales",
  mrp: "MRP",
  factory: "Factory",
  rp: "RP",
  clock: "Clock-In",
  tasks: "Tasks",
  requests: "Requests",
  stock: "Partner Stock",
  inventory: "Inventory",
  showroom: "Showroom",
  simulator: "Simulator",
  depot: "Depot",
};

export const MEAVO_APP_HOSTS = new Set([
  "meavo.app",
  "hols.meavo.app",
  "assembly.meavo.app",
  "sales.meavo.app",
  "mrp.meavo.app",
  "factory.meavo.app",
  "rp.meavo.app",
  "clock.meavo.app",
  "tasks.meavo.app",
  "requests.meavo.app",
  "stock.meavo.app",
  "inventory.meavo.app",
  "showroom.meavo.app",
  "simulator.meavo.app",
  "depot.meavo.app",
  "localhost",
]);

export function isMeavoAppKey(value: string | undefined): value is MeavoAppKey {
  return (
    value === "gateway" ||
    value === "hols" ||
    value === "assembly" ||
    value === "sales" ||
    value === "mrp" ||
    value === "factory" ||
    value === "rp" ||
    value === "clock" ||
    value === "tasks" ||
    value === "requests" ||
    value === "stock" ||
    value === "inventory" ||
    value === "showroom" ||
    value === "simulator" ||
    value === "depot"
  );
}
