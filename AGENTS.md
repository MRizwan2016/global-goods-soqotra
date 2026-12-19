# Architecture
- Tunisia RORO shipment records use `tunisia_roro_shipments` independently of container invoices to preserve the imported manifest workflow.
- RORO SWB PDFs live in the private `tunisia-roro-documents` Cloud bucket; record document references are storage paths, never public URLs, to protect shipping identities.
