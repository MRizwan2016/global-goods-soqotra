import { supabase } from "@/integrations/supabase/client";
import { RoroShipment, RoroShipmentInput } from "../types/roroTypes";

const TABLE = "tunisia_roro_shipments";

export const TunisiaRoroService = {
  async list(): Promise<RoroShipment[]> {
    const rows: RoroShipment[] = [];
    for (;;) {
      const { data, error } = await supabase.from(TABLE).select("*")
        .order("sr", { ascending: true, nullsFirst: false }).order("id")
        .range(rows.length, rows.length + 199);
      if (error) throw error;
      if (!data?.length) return rows;
      rows.push(...data as RoroShipment[]);
    }
  },

  async create(input: RoroShipmentInput): Promise<RoroShipment> {
    const { data, error } = await supabase
      .from(TABLE)
      .insert(input as never)
      .select()
      .single();
    if (error) throw error;
    return data as unknown as RoroShipment;
  },

  async update(id: string, input: RoroShipmentInput): Promise<RoroShipment> {
    const { data, error } = await supabase
      .from(TABLE)
      .update({ ...input, last_edited_at: new Date().toISOString() } as never)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data as unknown as RoroShipment;
  },

  async remove(id: string): Promise<void> {
    const { data, error } = await supabase.from(TABLE).delete().eq("id", id).select("id");
    if (error) throw error;
    if (!data?.length) throw new Error("Deletion was not permitted.");
  },

  async openDocument(path: string): Promise<void> {
    const { data, error } = await supabase.storage.from("tunisia-roro-documents").download(path);
    if (error) throw error;
    const url = URL.createObjectURL(data);
    const link = document.createElement("a");
    link.href = url;
    link.download = path.split("/").pop() || "SWB.pdf";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  },

  async nextSr(): Promise<number> {
    const { data, error } = await supabase
      .from(TABLE)
      .select("sr")
      .order("sr", { ascending: false })
      .limit(1);
    if (error) throw error;
    const top = data && data.length ? Number((data[0] as { sr: number | null }).sr || 0) : 0;
    return top + 1;
  },

  async uploadSwbDocument(shipment: RoroShipment, file: File): Promise<RoroShipment> {
    if (file.size > 20 * 1024 * 1024) throw new Error("Maximum file size is 20 MB.");
    if (file.type !== "application/pdf" && !file.type.startsWith("image/")) throw new Error("Choose a PDF or image.");
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `roro-swb/${shipment.id}/${Date.now()}_${safeName}`;
    const { error: uploadError } = await supabase.storage
      .from("tunisia-roro-documents")
      .upload(path, file, { upsert: true, contentType: file.type || "application/pdf" });
    if (uploadError) throw uploadError;

    return TunisiaRoroService.update(shipment.id, {
      swb_doc_name: file.name,
      swb_doc_url: path,
      swb_doc_uploaded_at: new Date().toISOString(),
      swb_issued: true,
    });
  },
};
