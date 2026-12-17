export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      cargo_status_notifications: {
        Row: {
          cargo_tracking_id: string
          customer_account_id: string
          email_sent_to: string
          error: string | null
          id: string
          new_status: string
          old_status: string | null
          resend_message_id: string | null
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          cargo_tracking_id: string
          customer_account_id: string
          email_sent_to: string
          error?: string | null
          id?: string
          new_status: string
          old_status?: string | null
          resend_message_id?: string | null
          sent_at?: string
        }
        Update: {
          cargo_tracking_id?: string
          customer_account_id?: string
          email_sent_to?: string
          error?: string | null
          id?: string
          new_status?: string
          old_status?: string | null
          resend_message_id?: string | null
          sent_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cargo_status_notifications_cargo_tracking_id_fkey"
            columns: ["cargo_tracking_id"]
            isOneToOne: false
            referencedRelation: "cargo_tracking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cargo_status_notifications_customer_account_id_fkey"
            columns: ["customer_account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      cargo_tracking: {
        Row: {
          arrival_date: string | null
          cargo_description: string | null
          clearance_date: string | null
          collection_date: string | null
          created_at: string
          created_by: string | null
          current_status: string
          customer_account_id: string
          customer_name: string
          delivery_date: string | null
          destination: string | null
          id: string
          in_transit_date: string | null
          invoice_number: string
          loaded_date: string | null
          notes: string | null
          origin: string | null
          processing_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          arrival_date?: string | null
          cargo_description?: string | null
          clearance_date?: string | null
          collection_date?: string | null
          created_at?: string
          created_by?: string | null
          current_status?: string
          customer_account_id: string
          customer_name: string
          delivery_date?: string | null
          destination?: string | null
          id?: string
          in_transit_date?: string | null
          invoice_number: string
          loaded_date?: string | null
          notes?: string | null
          origin?: string | null
          processing_date?: string | null
          updated_at?: string
        }
        Update: {
          arrival_date?: string | null
          cargo_description?: string | null
          clearance_date?: string | null
          collection_date?: string | null
          created_at?: string
          created_by?: string | null
          current_status?: string
          customer_account_id?: string
          customer_name?: string
          delivery_date?: string | null
          destination?: string | null
          id?: string
          in_transit_date?: string | null
          invoice_number?: string
          loaded_date?: string | null
          notes?: string | null
          origin?: string | null
          processing_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cargo_tracking_customer_account_id_fkey"
            columns: ["customer_account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      collection_performance: {
        Row: {
          city: string | null
          collection_date: string
          created_at: string
          id: string
          invoice_id: string | null
          job_id: string | null
          job_status: string | null
          job_type: string | null
          location: string | null
          on_time: boolean | null
          satisfaction_rating: number | null
          staff_id: string | null
          staff_name: string
          staff_type: string
          total_cbm: number | null
          total_packages: number | null
          total_revenue_qr: number | null
          total_weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          collection_date?: string
          created_at?: string
          id?: string
          invoice_id?: string | null
          job_id?: string | null
          job_status?: string | null
          job_type?: string | null
          location?: string | null
          on_time?: boolean | null
          satisfaction_rating?: number | null
          staff_id?: string | null
          staff_name: string
          staff_type?: string
          total_cbm?: number | null
          total_packages?: number | null
          total_revenue_qr?: number | null
          total_weight_kg?: number | null
        }
        Update: {
          city?: string | null
          collection_date?: string
          created_at?: string
          id?: string
          invoice_id?: string | null
          job_id?: string | null
          job_status?: string | null
          job_type?: string | null
          location?: string | null
          on_time?: boolean | null
          satisfaction_rating?: number | null
          staff_id?: string | null
          staff_name?: string
          staff_type?: string
          total_cbm?: number | null
          total_packages?: number | null
          total_revenue_qr?: number | null
          total_weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "collection_performance_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_cities: {
        Row: {
          country: string
          created_at: string
          created_by: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          country?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
        }
        Update: {
          country?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      customer_accounts: {
        Row: {
          activated_at: string | null
          activated_by: string | null
          country: string
          created_at: string
          email: string
          full_name: string
          id: string
          is_active: boolean
          mobile_number: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          activated_by?: string | null
          country?: string
          created_at?: string
          email: string
          full_name: string
          id?: string
          is_active?: boolean
          mobile_number: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          activated_at?: string | null
          activated_by?: string | null
          country?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean
          mobile_number?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      drivers: {
        Row: {
          country: string
          created_at: string
          id: string
          is_active: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          country: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
        }
        Update: {
          country?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
        }
        Relationships: []
      }
      invoices: {
        Row: {
          book_no: string | null
          consignee_name: string | null
          created_at: string
          id: string
          invoice_code: string | null
          invoice_no: string | null
          num_packages: number | null
          page_no: string | null
          shipper_name: string | null
          total_amount: number | null
          total_cbm: number | null
          total_gross_weight_kg: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          book_no?: string | null
          consignee_name?: string | null
          created_at?: string
          id?: string
          invoice_code?: string | null
          invoice_no?: string | null
          num_packages?: number | null
          page_no?: string | null
          shipper_name?: string | null
          total_amount?: number | null
          total_cbm?: number | null
          total_gross_weight_kg?: number | null
          updated_at?: string
        }
        Update: {
          book_no?: string | null
          consignee_name?: string | null
          created_at?: string
          id?: string
          invoice_code?: string | null
          invoice_no?: string | null
          num_packages?: number | null
          page_no?: string | null
          shipper_name?: string | null
          total_amount?: number | null
          total_cbm?: number | null
          total_gross_weight_kg?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      manage_invoice_book_stock: {
        Row: {
          assigned_date: string | null
          assigned_to_driver: string | null
          assigned_to_sales_rep: string | null
          available_pages: NonNullable<Json>
          book_number: string
          country: string
          country_id_number: string | null
          created_at: string
          end_page: string
          id: string
          job_data: Json | null
          job_number: string | null
          pages_used: number
          start_page: string
          status: string
          total_pages: number
          updated_at: string
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_date?: string | null
          assigned_to_driver?: string | null
          assigned_to_sales_rep?: string | null
          available_pages?: NonNullable<Json>
          book_number: string
          country: string
          country_id_number?: string | null
          created_at?: string
          end_page: string
          id?: string
          job_data?: Json | null
          job_number?: string | null
          pages_used?: number
          start_page: string
          status?: string
          total_pages?: number
          updated_at?: string
          whatsapp_number?: string | null
        }
        Update: {
          assigned_date?: string | null
          assigned_to_driver?: string | null
          assigned_to_sales_rep?: string | null
          available_pages?: NonNullable<Json>
          book_number?: string
          country?: string
          country_id_number?: string | null
          created_at?: string
          end_page?: string
          id?: string
          job_data?: Json | null
          job_number?: string | null
          pages_used?: number
          start_page?: string
          status?: string
          total_pages?: number
          updated_at?: string
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      package_types: {
        Row: {
          country: string | null
          created_at: string
          height_inches: number | null
          id: string
          is_default: boolean | null
          length_inches: number | null
          name: string
          updated_at: string
          volume_cbm: number | null
          weight_kg: number | null
          width_inches: number | null
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          height_inches?: number | null
          id?: string
          is_default?: boolean | null
          length_inches?: number | null
          name: string
          updated_at?: string
          volume_cbm?: number | null
          weight_kg?: number | null
          width_inches?: number | null
        }
        Update: {
          country?: string | null
          created_at?: string
          height_inches?: number | null
          id?: string
          is_default?: boolean | null
          length_inches?: number | null
          name?: string
          updated_at?: string
          volume_cbm?: number | null
          weight_kg?: number | null
          width_inches?: number | null
        }
        Relationships: []
      }
      payment_transactions: {
        Row: {
          amount_paid: number
          balance_after: number | null
          country: string | null
          created_at: string
          created_by: string | null
          currency: string | null
          discount_applied: number | null
          gross_amount: number | null
          id: string
          invoice_id: string | null
          invoice_number: string
          net_amount: number | null
          payment_date: string | null
          payment_method: string | null
          receipt_number: string | null
          remarks: string | null
          updated_at: string
          warehouse: string | null
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          balance_after?: number | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          discount_applied?: number | null
          gross_amount?: number | null
          id?: string
          invoice_id?: string | null
          invoice_number: string
          net_amount?: number | null
          payment_date?: string | null
          payment_method?: string | null
          receipt_number?: string | null
          remarks?: string | null
          updated_at?: string
          warehouse?: string | null
        }
        Update: {
          amount_paid?: number
          balance_after?: number | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          discount_applied?: number | null
          gross_amount?: number | null
          id?: string
          invoice_id?: string | null
          invoice_number?: string
          net_amount?: number | null
          payment_date?: string | null
          payment_method?: string | null
          receipt_number?: string | null
          remarks?: string | null
          updated_at?: string
          warehouse?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_transactions_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "payment_receivable_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_transactions_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "regional_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_transactions_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "sudan_customs_manifest"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          country: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          is_active: boolean | null
          is_admin: boolean | null
          mobile_number: string | null
          permissions: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          is_admin?: boolean | null
          mobile_number?: string | null
          permissions?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          is_admin?: boolean | null
          mobile_number?: string | null
          permissions?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      regional_invoice_packages: {
        Row: {
          box_number: number | null
          container_running_number: string | null
          created_at: string
          cubic_feet: number | null
          cubic_metre: number | null
          height: number | null
          id: string
          invoice_id: string
          length: number | null
          loaded_at: string | null
          loaded_by: string | null
          loading_status: string
          package_name: string | null
          price: number | null
          quantity: number | null
          volume: string | null
          volume_weight: number | null
          weight: number | null
          width: number | null
        }
        ComputedFields: never
        Insert: {
          box_number?: number | null
          container_running_number?: string | null
          created_at?: string
          cubic_feet?: number | null
          cubic_metre?: number | null
          height?: number | null
          id?: string
          invoice_id: string
          length?: number | null
          loaded_at?: string | null
          loaded_by?: string | null
          loading_status?: string
          package_name?: string | null
          price?: number | null
          quantity?: number | null
          volume?: string | null
          volume_weight?: number | null
          weight?: number | null
          width?: number | null
        }
        Update: {
          box_number?: number | null
          container_running_number?: string | null
          created_at?: string
          cubic_feet?: number | null
          cubic_metre?: number | null
          height?: number | null
          id?: string
          invoice_id?: string
          length?: number | null
          loaded_at?: string | null
          loaded_by?: string | null
          loading_status?: string
          package_name?: string | null
          price?: number | null
          quantity?: number | null
          volume?: string | null
          volume_weight?: number | null
          weight?: number | null
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "regional_invoice_packages_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "payment_receivable_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "regional_invoice_packages_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "regional_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "regional_invoice_packages_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "sudan_customs_manifest"
            referencedColumns: ["id"]
          },
        ]
      }
      regional_invoices: {
        Row: {
          banking_date: string | null
          book_number: string | null
          cargo_type: string | null
          consignee_address: string | null
          consignee_city: string | null
          consignee_country: string | null
          consignee_delivery_address: string | null
          consignee_district: string | null
          consignee_email: string | null
          consignee_id_number: string | null
          consignee_landline: string | null
          consignee_mobile: string | null
          consignee_name: string | null
          consignee_prefix: string | null
          consignee_province: string | null
          container_running_number: string | null
          country: string
          created_at: string
          created_by: string | null
          description: string | null
          destination: string | null
          destination_clearing: number | null
          destination_door_delivery: number | null
          destination_transport: number | null
          discount: number | null
          district: string | null
          documents_fee: number | null
          door_to_door: string | null
          driver_name: string | null
          extra_data: Json | null
          freight: number | null
          freight_by: string | null
          gift_cargo: string | null
          gross: number | null
          id: string
          invoice_date: string | null
          invoice_number: string
          job_number: string | null
          loaded_at: string | null
          local_transport: number | null
          net: number | null
          other: number | null
          packing_charges: number | null
          page_number: string | null
          payment_date: string | null
          payment_method: string | null
          payment_status: string | null
          port: string | null
          pre_paid: string | null
          rate: number | null
          receipt_number: string | null
          remarks: string | null
          sales_representative: string | null
          sector: string | null
          service_type: string | null
          shipper_address: string | null
          shipper_city: string | null
          shipper_country: string | null
          shipper_email: string | null
          shipper_id_number: string | null
          shipper_mobile: string | null
          shipper_name: string | null
          shipper_prefix: string | null
          status: string | null
          storage: number | null
          terminal: string | null
          total_packages: number | null
          total_volume: number | null
          total_weight: number | null
          transportation_fee: number | null
          updated_at: string
          vessel_running_number: string | null
          warehouse: string | null
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          banking_date?: string | null
          book_number?: string | null
          cargo_type?: string | null
          consignee_address?: string | null
          consignee_city?: string | null
          consignee_country?: string | null
          consignee_delivery_address?: string | null
          consignee_district?: string | null
          consignee_email?: string | null
          consignee_id_number?: string | null
          consignee_landline?: string | null
          consignee_mobile?: string | null
          consignee_name?: string | null
          consignee_prefix?: string | null
          consignee_province?: string | null
          container_running_number?: string | null
          country: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          destination?: string | null
          destination_clearing?: number | null
          destination_door_delivery?: number | null
          destination_transport?: number | null
          discount?: number | null
          district?: string | null
          documents_fee?: number | null
          door_to_door?: string | null
          driver_name?: string | null
          extra_data?: Json | null
          freight?: number | null
          freight_by?: string | null
          gift_cargo?: string | null
          gross?: number | null
          id?: string
          invoice_date?: string | null
          invoice_number: string
          job_number?: string | null
          loaded_at?: string | null
          local_transport?: number | null
          net?: number | null
          other?: number | null
          packing_charges?: number | null
          page_number?: string | null
          payment_date?: string | null
          payment_method?: string | null
          payment_status?: string | null
          port?: string | null
          pre_paid?: string | null
          rate?: number | null
          receipt_number?: string | null
          remarks?: string | null
          sales_representative?: string | null
          sector?: string | null
          service_type?: string | null
          shipper_address?: string | null
          shipper_city?: string | null
          shipper_country?: string | null
          shipper_email?: string | null
          shipper_id_number?: string | null
          shipper_mobile?: string | null
          shipper_name?: string | null
          shipper_prefix?: string | null
          status?: string | null
          storage?: number | null
          terminal?: string | null
          total_packages?: number | null
          total_volume?: number | null
          total_weight?: number | null
          transportation_fee?: number | null
          updated_at?: string
          vessel_running_number?: string | null
          warehouse?: string | null
          whatsapp_number?: string | null
        }
        Update: {
          banking_date?: string | null
          book_number?: string | null
          cargo_type?: string | null
          consignee_address?: string | null
          consignee_city?: string | null
          consignee_country?: string | null
          consignee_delivery_address?: string | null
          consignee_district?: string | null
          consignee_email?: string | null
          consignee_id_number?: string | null
          consignee_landline?: string | null
          consignee_mobile?: string | null
          consignee_name?: string | null
          consignee_prefix?: string | null
          consignee_province?: string | null
          container_running_number?: string | null
          country?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          destination?: string | null
          destination_clearing?: number | null
          destination_door_delivery?: number | null
          destination_transport?: number | null
          discount?: number | null
          district?: string | null
          documents_fee?: number | null
          door_to_door?: string | null
          driver_name?: string | null
          extra_data?: Json | null
          freight?: number | null
          freight_by?: string | null
          gift_cargo?: string | null
          gross?: number | null
          id?: string
          invoice_date?: string | null
          invoice_number?: string
          job_number?: string | null
          loaded_at?: string | null
          local_transport?: number | null
          net?: number | null
          other?: number | null
          packing_charges?: number | null
          page_number?: string | null
          payment_date?: string | null
          payment_method?: string | null
          payment_status?: string | null
          port?: string | null
          pre_paid?: string | null
          rate?: number | null
          receipt_number?: string | null
          remarks?: string | null
          sales_representative?: string | null
          sector?: string | null
          service_type?: string | null
          shipper_address?: string | null
          shipper_city?: string | null
          shipper_country?: string | null
          shipper_email?: string | null
          shipper_id_number?: string | null
          shipper_mobile?: string | null
          shipper_name?: string | null
          shipper_prefix?: string | null
          status?: string | null
          storage?: number | null
          terminal?: string | null
          total_packages?: number | null
          total_volume?: number | null
          total_weight?: number | null
          transportation_fee?: number | null
          updated_at?: string
          vessel_running_number?: string | null
          warehouse?: string | null
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      sales_representatives: {
        Row: {
          country: string
          created_at: string
          employee_number: string | null
          id: string
          is_active: boolean
          name: string
          operation: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          country: string
          created_at?: string
          employee_number?: string | null
          id?: string
          is_active?: boolean
          name: string
          operation?: string | null
          title?: string | null
        }
        Update: {
          country?: string
          created_at?: string
          employee_number?: string | null
          id?: string
          is_active?: boolean
          name?: string
          operation?: string | null
          title?: string | null
        }
        Relationships: []
      }
      schedule_jobs: {
        Row: {
          created_at: string
          id: string
          job_data: NonNullable<Json>
          schedule_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          job_data?: NonNullable<Json>
          schedule_id: string
        }
        Update: {
          created_at?: string
          id?: string
          job_data?: NonNullable<Json>
          schedule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "schedule_jobs_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "schedules"
            referencedColumns: ["id"]
          },
        ]
      }
      schedules: {
        Row: {
          country: string
          created_at: string
          created_by: string | null
          driver: string | null
          helper: string | null
          id: string
          sales_rep: string | null
          schedule_date: string
          schedule_number: string
          status: string | null
          total_jobs: number | null
          updated_at: string
          vehicle: string
        }
        ComputedFields: never
        Insert: {
          country?: string
          created_at?: string
          created_by?: string | null
          driver?: string | null
          helper?: string | null
          id?: string
          sales_rep?: string | null
          schedule_date: string
          schedule_number: string
          status?: string | null
          total_jobs?: number | null
          updated_at?: string
          vehicle: string
        }
        Update: {
          country?: string
          created_at?: string
          created_by?: string | null
          driver?: string | null
          helper?: string | null
          id?: string
          sales_rep?: string | null
          schedule_date?: string
          schedule_number?: string
          status?: string | null
          total_jobs?: number | null
          updated_at?: string
          vehicle?: string
        }
        Relationships: []
      }
      sl_book_assignments: {
        Row: {
          assigned_date: string
          book_number: string
          country: string
          created_at: string
          end_page_no: string
          id: string
          pages_used: number
          staff_name: string
          start_page_no: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_date?: string
          book_number: string
          country?: string
          created_at?: string
          end_page_no: string
          id?: string
          pages_used?: number
          staff_name: string
          start_page_no: string
          status?: string
          updated_at?: string
        }
        Update: {
          assigned_date?: string
          book_number?: string
          country?: string
          created_at?: string
          end_page_no?: string
          id?: string
          pages_used?: number
          staff_name?: string
          start_page_no?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      tunisia_containers: {
        Row: {
          container_number: string
          created_at: string
          id: string
          loaded_vehicles: Json | null
          seal_number: string | null
          status: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          container_number: string
          created_at?: string
          id?: string
          loaded_vehicles?: Json | null
          seal_number?: string | null
          status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          container_number?: string
          created_at?: string
          id?: string
          loaded_vehicles?: Json | null
          seal_number?: string | null
          status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tunisia_invoices: {
        Row: {
          created_at: string
          customer_id: string | null
          date: string | null
          hbl_number: string | null
          id: string
          invoice_number: string
          payment_details: Json | null
          personal_effects: Json | null
          status: string | null
          supporting_documents: Json | null
          total_amount: number | null
          updated_at: string
          user_id: string
          vehicle: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id?: string | null
          date?: string | null
          hbl_number?: string | null
          id?: string
          invoice_number: string
          payment_details?: Json | null
          personal_effects?: Json | null
          status?: string | null
          supporting_documents?: Json | null
          total_amount?: number | null
          updated_at?: string
          user_id: string
          vehicle?: Json | null
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          date?: string | null
          hbl_number?: string | null
          id?: string
          invoice_number?: string
          payment_details?: Json | null
          personal_effects?: Json | null
          status?: string | null
          supporting_documents?: Json | null
          total_amount?: number | null
          updated_at?: string
          user_id?: string
          vehicle?: Json | null
        }
        Relationships: []
      }
      tunisia_payment_receipts: {
        Row: {
          amount: number
          created_at: string
          id: string
          invoice_id: string
          invoice_number: string
          notes: string | null
          payment_date: string
          payment_method: string
          receipt_number: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          invoice_id: string
          invoice_number: string
          notes?: string | null
          payment_date: string
          payment_method?: string
          receipt_number: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          invoice_id?: string
          invoice_number?: string
          notes?: string | null
          payment_date?: string
          payment_method?: string
          receipt_number?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tunisia_roro_shipments: {
        Row: {
          amount_paid: number
          bl: string | null
          cbm: number | null
          chassis: string | null
          colour: string | null
          consignee: string
          created_at: string
          created_by: string | null
          description: string | null
          freight: number
          id: string
          last_edited_at: string | null
          last_edited_by: string | null
          loading_status: string | null
          model: number | null
          notes: string | null
          passport: string | null
          plate: string | null
          released: boolean
          sector: string
          sr: number | null
          storage_charges: number
          swb_doc_name: string | null
          swb_doc_uploaded_at: string | null
          swb_doc_url: string | null
          swb_issued: boolean
          updated_at: string
          vessel: string | null
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          bl?: string | null
          cbm?: number | null
          chassis?: string | null
          colour?: string | null
          consignee: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          freight?: number
          id?: string
          last_edited_at?: string | null
          last_edited_by?: string | null
          loading_status?: string | null
          model?: number | null
          notes?: string | null
          passport?: string | null
          plate?: string | null
          released?: boolean
          sector?: string
          sr?: number | null
          storage_charges?: number
          swb_doc_name?: string | null
          swb_doc_uploaded_at?: string | null
          swb_doc_url?: string | null
          swb_issued?: boolean
          updated_at?: string
          vessel?: string | null
          weight?: number | null
        }
        Update: {
          amount_paid?: number
          bl?: string | null
          cbm?: number | null
          chassis?: string | null
          colour?: string | null
          consignee?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          freight?: number
          id?: string
          last_edited_at?: string | null
          last_edited_by?: string | null
          loading_status?: string | null
          model?: number | null
          notes?: string | null
          passport?: string | null
          plate?: string | null
          released?: boolean
          sector?: string
          sr?: number | null
          storage_charges?: number
          swb_doc_name?: string | null
          swb_doc_uploaded_at?: string | null
          swb_doc_url?: string | null
          swb_issued?: boolean
          updated_at?: string
          vessel?: string | null
          weight?: number | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vehicle_maintenance: {
        Row: {
          cost: number | null
          created_at: string
          created_by: string | null
          description: string | null
          driver_name: string | null
          id: string
          next_service_due: string | null
          service_date: string
          service_type: string
          status: string
          updated_at: string
          vehicle_number: string
        }
        ComputedFields: never
        Insert: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          driver_name?: string | null
          id?: string
          next_service_due?: string | null
          service_date?: string
          service_type?: string
          status?: string
          updated_at?: string
          vehicle_number: string
        }
        Update: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          driver_name?: string | null
          id?: string
          next_service_due?: string | null
          service_date?: string
          service_type?: string
          status?: string
          updated_at?: string
          vehicle_number?: string
        }
        Relationships: []
      }
      warehouse_storage: {
        Row: {
          cargo_type: string
          country: string
          created_at: string
          created_by: string | null
          customer_name: string | null
          daily_rate: number
          grace_period_days: number
          id: string
          invoice_id: string | null
          invoice_number: string
          notes: string | null
          paid_amount: number | null
          paid_date: string | null
          storage_fee_paid: boolean
          storage_invoice_number: string | null
          total_cbm: number | null
          updated_at: string
          warehouse_received_date: string
        }
        ComputedFields: never
        Insert: {
          cargo_type?: string
          country: string
          created_at?: string
          created_by?: string | null
          customer_name?: string | null
          daily_rate?: number
          grace_period_days?: number
          id?: string
          invoice_id?: string | null
          invoice_number: string
          notes?: string | null
          paid_amount?: number | null
          paid_date?: string | null
          storage_fee_paid?: boolean
          storage_invoice_number?: string | null
          total_cbm?: number | null
          updated_at?: string
          warehouse_received_date?: string
        }
        Update: {
          cargo_type?: string
          country?: string
          created_at?: string
          created_by?: string | null
          customer_name?: string | null
          daily_rate?: number
          grace_period_days?: number
          id?: string
          invoice_id?: string | null
          invoice_number?: string
          notes?: string | null
          paid_amount?: number | null
          paid_date?: string | null
          storage_fee_paid?: boolean
          storage_invoice_number?: string | null
          total_cbm?: number | null
          updated_at?: string
          warehouse_received_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "warehouse_storage_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "payment_receivable_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_storage_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "regional_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warehouse_storage_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "sudan_customs_manifest"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      payment_receivable_summary: {
        Row: {
          balance_due: number | null
          book_number: string | null
          consignee_mobile: string | null
          consignee_name: string | null
          country: string | null
          created_at: string | null
          currency: string | null
          discount: number | null
          gross: number | null
          id: string | null
          invoice_date: string | null
          invoice_number: string | null
          job_number: string | null
          net: number | null
          payment_method: string | null
          payment_status: string | null
          shipper_mobile: string | null
          shipper_name: string | null
          total_discount_applied: number | null
          total_paid: number | null
          warehouse: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      staff_annual_performance: {
        Row: {
          avg_satisfaction: number | null
          collection_jobs: number | null
          completed_jobs: number | null
          delivery_jobs: number | null
          on_time_completion_rate: number | null
          staff_id: string | null
          staff_name: string | null
          staff_type: string | null
          total_jobs: number | null
          total_packages: number | null
          total_revenue_qr: number | null
          total_volume_cbm: number | null
          total_weight_kg: number | null
          year: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      staff_daily_performance: {
        Row: {
          avg_satisfaction: number | null
          collection_date: string | null
          collection_jobs: number | null
          completed_jobs: number | null
          delivery_jobs: number | null
          on_time_completion_rate: number | null
          staff_id: string | null
          staff_name: string | null
          staff_type: string | null
          total_jobs: number | null
          total_packages: number | null
          total_revenue_qr: number | null
          total_volume_cbm: number | null
          total_weight_kg: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      staff_monthly_performance: {
        Row: {
          avg_satisfaction: number | null
          collection_jobs: number | null
          completed_jobs: number | null
          delivery_jobs: number | null
          month: number | null
          month_start: string | null
          on_time_completion_rate: number | null
          staff_id: string | null
          staff_name: string | null
          staff_type: string | null
          total_jobs: number | null
          total_packages: number | null
          total_revenue_qr: number | null
          total_volume_cbm: number | null
          total_weight_kg: number | null
          year: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      staff_weekly_performance: {
        Row: {
          avg_satisfaction: number | null
          collection_jobs: number | null
          completed_jobs: number | null
          delivery_jobs: number | null
          on_time_completion_rate: number | null
          staff_id: string | null
          staff_name: string | null
          staff_type: string | null
          total_jobs: number | null
          total_packages: number | null
          total_revenue_qr: number | null
          total_volume_cbm: number | null
          total_weight_kg: number | null
          week_start: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      sudan_customs_manifest: {
        Row: {
          book_number: string | null
          consignee_name: string | null
          description: string | null
          id: string | null
          invoice_date: string | null
          invoice_number: string | null
          job_number: string | null
          page_number: string | null
          sector: string | null
          shipper_name: string | null
          total_packages: number | null
          total_volume: number | null
          total_weight: number | null
        }
        ComputedFields: never
        Insert: {
          book_number?: string | null
          consignee_name?: string | null
          description?: string | null
          id?: string | null
          invoice_date?: string | null
          invoice_number?: string | null
          job_number?: string | null
          page_number?: string | null
          sector?: string | null
          shipper_name?: string | null
          total_packages?: number | null
          total_volume?: number | null
          total_weight?: number | null
        }
        Update: {
          book_number?: string | null
          consignee_name?: string | null
          description?: string | null
          id?: string | null
          invoice_date?: string | null
          invoice_number?: string | null
          job_number?: string | null
          page_number?: string | null
          sector?: string | null
          shipper_name?: string | null
          total_packages?: number | null
          total_volume?: number | null
          total_weight?: number | null
        }
        Relationships: []
      }
      weekly_performance_leaderboard: {
        Row: {
          employee_number: string | null
          is_active: boolean | null
          jobs_closed: number | null
          month_start: string | null
          net_revenue: number | null
          operation: string | null
          region: string | null
          rep_id: string | null
          rep_name: string | null
          total_revenue: number | null
          week_start: string | null
          year: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_customer_active: { Args: { _user_id: string }; Returns: boolean }
      track_cargo_by_invoice: {
        Args: { _invoice_number: string }
        Returns: {
          arrival_date: string
          cargo_description: string
          clearance_date: string
          collection_date: string
          created_at: string
          current_status: string
          customer_name: string
          delivery_date: string
          destination: string
          id: string
          in_transit_date: string
          invoice_number: string
          loaded_date: string
          notes: string
          origin: string
          processing_date: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "staff" | "customer"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "staff", "customer"],
    },
  },
} as const
