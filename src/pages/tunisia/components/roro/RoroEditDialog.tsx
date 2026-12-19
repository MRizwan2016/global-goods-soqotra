import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { RoroShipment, RoroShipmentInput } from "../../types/roroTypes";

interface Props {
  open: boolean;
  shipment: RoroShipment | null;
  defaultSr?: number;
  onClose: () => void;
  onSave: (input: RoroShipmentInput) => Promise<void>;
}

const emptyForm: RoroShipmentInput = {
  sr: null,
  plate: "",
  consignee: "",
  passport: "",
  description: "",
  model: null,
  colour: "",
  chassis: "",
  cbm: 0,
  weight: 0,
  bl: "",
  vessel: "",
  loading_status: "",
  swb_issued: false,
  released: false,
  freight: 0,
  storage_charges: 0,
  amount_paid: 0,
  notes: "",
  sector: "LA GOULETTE",
};

const RoroEditDialog: React.FC<Props> = ({ open, shipment, defaultSr, onClose, onSave }) => {
  const [form, setForm] = useState<RoroShipmentInput>(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (shipment) {
      const { id, created_at, updated_at, ...rest } = shipment;
      setForm(rest);
    } else {
      setForm({ ...emptyForm, sr: defaultSr ?? null });
    }
  }, [open, shipment, defaultSr]);

  const set = (key: keyof RoroShipmentInput, value: unknown) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  };

  const total = Number(form.freight || 0) + Number(form.storage_charges || 0);
  const balance = total - Number(form.amount_paid || 0);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{shipment ? `Edit Vehicle — ${String(shipment.plate || "")}` : "Add Vehicle Shipment"}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="roro-sr-no">SR No.</Label>
            <Input id="roro-sr-no" type="number" value={String(form.sr ?? "")} onChange={(e) => set("sr", e.target.value ? Number(e.target.value) : null)} />
          </div>
          <div>
            <Label htmlFor="roro-export-plate">Export Plate</Label>
            <Input id="roro-export-plate" value={String(form.plate ?? "")} onChange={(e) => set("plate", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="roro-b-l-number">B/L Number</Label>
            <Input id="roro-b-l-number" value={String(form.bl ?? "")} onChange={(e) => set("bl", e.target.value)} />
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="roro-consignee">Consignee</Label>
            <Input id="roro-consignee" value={String(form.consignee ?? "")} onChange={(e) => set("consignee", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="roro-passport-id">Passport / ID</Label>
            <Input id="roro-passport-id" value={String(form.passport ?? "")} onChange={(e) => set("passport", e.target.value)} />
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="roro-vehicle-description">Vehicle Description</Label>
            <Input id="roro-vehicle-description" value={String(form.description ?? "")} onChange={(e) => set("description", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="roro-model-year">Model Year</Label>
            <Input id="roro-model-year" type="number" value={String(form.model ?? "")} onChange={(e) => set("model", e.target.value ? Number(e.target.value) : null)} />
          </div>

          <div>
            <Label htmlFor="roro-colour">Colour</Label>
            <Input id="roro-colour" value={String(form.colour ?? "")} onChange={(e) => set("colour", e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="roro-chassis-number">Chassis Number</Label>
            <Input id="roro-chassis-number" value={String(form.chassis ?? "")} onChange={(e) => set("chassis", e.target.value)} />
          </div>

          <div>
            <Label htmlFor="roro-cbm">CBM</Label>
            <Input id="roro-cbm" type="number" step="0.001" value={String(form.cbm ?? 0)} onChange={(e) => set("cbm", Number(e.target.value))} />
          </div>
          <div>
            <Label htmlFor="roro-weight-kg">Weight (KG)</Label>
            <Input id="roro-weight-kg" type="number" value={String(form.weight ?? 0)} onChange={(e) => set("weight", Number(e.target.value))} />
          </div>
          <div>
            <Label htmlFor="roro-vessel-voyage">Vessel / Voyage</Label>
            <Input id="roro-vessel-voyage" value={String(form.vessel ?? "")} onChange={(e) => set("vessel", e.target.value)} />
          </div>

          <div>
            <Label htmlFor="roro-loading-status">Loading Status</Label>
            <Input id="roro-loading-status" value={String(form.loading_status ?? "")} onChange={(e) => set("loading_status", e.target.value)} placeholder="LOADED" />
          </div>
          <div>
            <Label htmlFor="roro-freight-qar">Freight (QAR)</Label>
            <Input id="roro-freight-qar" type="number" value={String(form.freight ?? 0)} onChange={(e) => set("freight", Number(e.target.value))} />
          </div>
          <div>
            <Label htmlFor="roro-storage-qar">Storage (QAR)</Label>
            <Input id="roro-storage-qar" type="number" value={String(form.storage_charges ?? 0)} onChange={(e) => set("storage_charges", Number(e.target.value))} />
          </div>

          <div>
            <Label htmlFor="roro-amount-paid-qar">Amount Paid (QAR)</Label>
            <Input id="roro-amount-paid-qar" type="number" value={String(form.amount_paid ?? 0)} onChange={(e) => set("amount_paid", Number(e.target.value))} />
          </div>
          <div className="flex items-end gap-6 md:col-span-2">
            <div className="flex items-center gap-2">
              <Switch checked={!!form.swb_issued} onCheckedChange={(v) => set("swb_issued", v)} />
              <Label>SWB Issued</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={!!form.released} onCheckedChange={(v) => set("released", v)} />
              <Label>Released</Label>
            </div>
          </div>

          <div className="md:col-span-3">
            <Label htmlFor="roro-notes">Notes</Label>
            <Textarea id="roro-notes" value={String(form.notes ?? "")} onChange={(e) => set("notes", e.target.value)} />
          </div>
        </div>

        <div className="rounded-md bg-muted p-3 text-sm flex gap-6">
          <span>Total: <strong>QAR {total.toLocaleString()}</strong></span>
          <span>Balance: <strong className={balance > 0 ? "text-destructive" : "text-primary"}>QAR {balance.toLocaleString()}</strong></span>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} disabled={saving || !String(form.consignee || "").trim()}>
            {saving ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default RoroEditDialog;
