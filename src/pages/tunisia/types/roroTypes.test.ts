import { describe, it, expect } from "vitest";
import { roroTotal, roroBalance, RoroShipment } from "./roroTypes";
describe("RORO shipment payments", () => {
  it("adds freight and storage to total", () => { expect(roroTotal({ freight: 8000, storage_charges: 500 } as RoroShipment)).toBe(8500); });
  it("deducts amount paid from total", () => { expect(roroBalance({ freight: 8000, storage_charges: 0, amount_paid: 2000 } as RoroShipment)).toBe(6000); });
  it("shows zero balance for fully paid freight", () => { expect(roroBalance({ freight: 8000, storage_charges: 0, amount_paid: 8000 } as RoroShipment)).toBe(0); });
});
