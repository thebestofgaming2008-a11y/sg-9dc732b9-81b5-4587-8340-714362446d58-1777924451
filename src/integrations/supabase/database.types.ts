/* eslint-disable @typescript-eslint/no-empty-object-type */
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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          created_at: string | null
          entity_id: string | null
          entity_type: string | null
          id: string
          ip_address: unknown
          new_values: Json | null
          old_values: Json | null
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          ip_address?: unknown
          new_values?: Json | null
          old_values?: Json | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          ip_address?: unknown
          new_values?: Json | null
          old_values?: Json | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      addresses: {
        Row: {
          address_line_1: string
          address_line_2: string | null
          city: string
          country: string
          country_code: string | null
          created_at: string | null
          full_name: string
          id: string
          is_billing_address: boolean | null
          is_default: boolean | null
          label: string | null
          landmark: string | null
          phone: string
          postal_code: string
          state: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          address_line_1: string
          address_line_2?: string | null
          city: string
          country?: string
          country_code?: string | null
          created_at?: string | null
          full_name: string
          id?: string
          is_billing_address?: boolean | null
          is_default?: boolean | null
          label?: string | null
          landmark?: string | null
          phone: string
          postal_code: string
          state: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          address_line_1?: string
          address_line_2?: string | null
          city?: string
          country?: string
          country_code?: string | null
          created_at?: string | null
          full_name?: string
          id?: string
          is_billing_address?: boolean | null
          is_default?: boolean | null
          label?: string | null
          landmark?: string | null
          phone?: string
          postal_code?: string
          state?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      banners: {
        Row: {
          button_text: string | null
          created_at: string | null
          ends_at: string | null
          id: string
          image_url: string
          image_url_mobile: string | null
          is_active: boolean | null
          link_url: string | null
          position: string | null
          sort_order: number | null
          starts_at: string | null
          subtitle: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          button_text?: string | null
          created_at?: string | null
          ends_at?: string | null
          id?: string
          image_url: string
          image_url_mobile?: string | null
          is_active?: boolean | null
          link_url?: string | null
          position?: string | null
          sort_order?: number | null
          starts_at?: string | null
          subtitle?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          button_text?: string | null
          created_at?: string | null
          ends_at?: string | null
          id?: string
          image_url?: string
          image_url_mobile?: string | null
          is_active?: boolean | null
          link_url?: string | null
          position?: string | null
          sort_order?: number | null
          starts_at?: string | null
          subtitle?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      cart_items: {
        Row: {
          created_at: string | null
          id: string
          product_id: string
          quantity: number | null
          saved_for_later: boolean | null
          session_id: string | null
          updated_at: string | null
          user_id: string | null
          variant_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          product_id: string
          quantity?: number | null
          saved_for_later?: boolean | null
          session_id?: string | null
          updated_at?: string | null
          user_id?: string | null
          variant_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          product_id?: string
          quantity?: number | null
          saved_for_later?: boolean | null
          session_id?: string | null
          updated_at?: string | null
          user_id?: string | null
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cart_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cart_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          is_featured: boolean | null
          level: number | null
          meta_description: string | null
          meta_title: string | null
          name: string
          parent_id: string | null
          path: string | null
          products_count: number | null
          slug: string
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_featured?: boolean | null
          level?: number | null
          meta_description?: string | null
          meta_title?: string | null
          name: string
          parent_id?: string | null
          path?: string | null
          products_count?: number | null
          slug: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_featured?: boolean | null
          level?: number | null
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          parent_id?: string | null
          path?: string | null
          products_count?: number | null
          slug?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      coupon_usage: {
        Row: {
          coupon_id: string
          created_at: string | null
          discount_applied: number
          id: string
          order_id: string | null
          user_id: string | null
        }
        Insert: {
          coupon_id: string
          created_at?: string | null
          discount_applied: number
          id?: string
          order_id?: string | null
          user_id?: string | null
        }
        Update: {
          coupon_id?: string
          created_at?: string | null
          discount_applied?: number
          id?: string
          order_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coupon_usage_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coupon_usage_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      coupons: {
        Row: {
          applicable_categories: string[] | null
          applicable_products: string[] | null
          code: string
          created_at: string | null
          created_by: string | null
          current_uses: number | null
          description: string | null
          discount_type: Database["public"]["Enums"]["discount_type"]
          discount_value: number
          excluded_products: string[] | null
          id: string
          is_active: boolean | null
          is_first_order_only: boolean | null
          max_discount_inr: number | null
          max_discount_usd: number | null
          max_uses: number | null
          max_uses_per_user: number | null
          minimum_order_inr: number | null
          minimum_order_usd: number | null
          updated_at: string | null
          valid_from: string | null
          valid_until: string | null
        }
        Insert: {
          applicable_categories?: string[] | null
          applicable_products?: string[] | null
          code: string
          created_at?: string | null
          created_by?: string | null
          current_uses?: number | null
          description?: string | null
          discount_type?: Database["public"]["Enums"]["discount_type"]
          discount_value: number
          excluded_products?: string[] | null
          id?: string
          is_active?: boolean | null
          is_first_order_only?: boolean | null
          max_discount_inr?: number | null
          max_discount_usd?: number | null
          max_uses?: number | null
          max_uses_per_user?: number | null
          minimum_order_inr?: number | null
          minimum_order_usd?: number | null
          updated_at?: string | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          applicable_categories?: string[] | null
          applicable_products?: string[] | null
          code?: string
          created_at?: string | null
          created_by?: string | null
          current_uses?: number | null
          description?: string | null
          discount_type?: Database["public"]["Enums"]["discount_type"]
          discount_value?: number
          excluded_products?: string[] | null
          id?: string
          is_active?: boolean | null
          is_first_order_only?: boolean | null
          max_discount_inr?: number | null
          max_discount_usd?: number | null
          max_uses?: number | null
          max_uses_per_user?: number | null
          minimum_order_inr?: number | null
          minimum_order_usd?: number | null
          updated_at?: string | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: []
      }
      exchange_rates: {
        Row: {
          base_currency: string
          created_at: string | null
          fetched_at: string | null
          id: string
          rate: number | null
          rates: Json | null
          source: string | null
          target_currency: string | null
        }
        Insert: {
          base_currency?: string
          created_at?: string | null
          fetched_at?: string | null
          id?: string
          rate?: number | null
          rates?: Json | null
          source?: string | null
          target_currency?: string | null
        }
        Update: {
          base_currency?: string
          created_at?: string | null
          fetched_at?: string | null
          id?: string
          rate?: number | null
          rates?: Json | null
          source?: string | null
          target_currency?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string | null
          data: Json | null
          id: string
          is_read: boolean | null
          message: string | null
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          data?: Json | null
          id?: string
          is_read?: boolean | null
          message?: string | null
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          id?: string
          is_read?: boolean | null
          message?: string | null
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string | null
          currency: string
          id: string
          is_reviewed: boolean | null
          order_id: string
          product_author: string | null
          product_id: string | null
          product_image: string | null
          product_name: string
          product_sku: string | null
          quantity: number
          total_price: number
          unit_price: number
          variant_id: string | null
          variant_name: string | null
        }
        Insert: {
          created_at?: string | null
          currency: string
          id?: string
          is_reviewed?: boolean | null
          order_id: string
          product_author?: string | null
          product_id?: string | null
          product_image?: string | null
          product_name: string
          product_sku?: string | null
          quantity: number
          total_price: number
          unit_price: number
          variant_id?: string | null
          variant_name?: string | null
        }
        Update: {
          created_at?: string | null
          currency?: string
          id?: string
          is_reviewed?: boolean | null
          order_id?: string
          product_author?: string | null
          product_id?: string | null
          product_image?: string | null
          product_name?: string
          product_sku?: string | null
          quantity?: number
          total_price?: number
          unit_price?: number
          variant_id?: string | null
          variant_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      order_status_history: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string
          is_customer_visible: boolean | null
          note: string | null
          order_id: string
          previous_status: Database["public"]["Enums"]["order_status"] | null
          status: Database["public"]["Enums"]["order_status"]
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_customer_visible?: boolean | null
          note?: string | null
          order_id: string
          previous_status?: Database["public"]["Enums"]["order_status"] | null
          status: Database["public"]["Enums"]["order_status"]
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_customer_visible?: boolean | null
          note?: string | null
          order_id?: string
          previous_status?: Database["public"]["Enums"]["order_status"] | null
          status?: Database["public"]["Enums"]["order_status"]
        }
        Relationships: [
          {
            foreignKeyName: "order_status_history_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          admin_notes: string | null
          billing_address_line_1: string | null
          billing_city: string | null
          billing_country: string | null
          billing_name: string | null
          billing_postal_code: string | null
          billing_same_as_shipping: boolean | null
          billing_state: string | null
          cancelled_at: string | null
          confirmed_at: string | null
          coupon_code: string | null
          coupon_discount: number | null
          coupon_id: string | null
          created_at: string | null
          currency: string
          customer_notes: string | null
          delivered_at: string | null
          discount: number | null
          estimated_delivery_max: string | null
          estimated_delivery_min: string | null
          exchange_rate: number | null
          gift_message: string | null
          id: string
          internal_notes: string | null
          ip_address: unknown
          is_gift: boolean | null
          order_number: string
          paid_at: string | null
          payment_id: string | null
          payment_method: string | null
          payment_order_id: string | null
          payment_provider: string | null
          payment_signature: string | null
          payment_status: Database["public"]["Enums"]["payment_status"] | null
          processing_at: string | null
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          razorpay_signature: string | null
          refunded_at: string | null
          shipped_at: string | null
          shipping_address: string | null
          shipping_address_line_1: string
          shipping_address_line_2: string | null
          shipping_city: string
          shipping_cost: number | null
          shipping_country: string
          shipping_country_code: string | null
          shipping_email: string
          shipping_method: string | null
          shipping_name: string
          shipping_phone: string
          shipping_postal_code: string
          shipping_state: string
          shipping_zone_id: string | null
          status: Database["public"]["Enums"]["order_status"] | null
          subtotal: number
          tax: number | null
          total: number
          total_in_usd: number | null
          tracking_carrier: string | null
          tracking_number: string | null
          tracking_url: string | null
          updated_at: string | null
          user_agent: string | null
          user_id: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        Insert: {
          admin_notes?: string | null
          billing_address_line_1?: string | null
          billing_city?: string | null
          billing_country?: string | null
          billing_name?: string | null
          billing_postal_code?: string | null
          billing_same_as_shipping?: boolean | null
          billing_state?: string | null
          cancelled_at?: string | null
          confirmed_at?: string | null
          coupon_code?: string | null
          coupon_discount?: number | null
          coupon_id?: string | null
          created_at?: string | null
          currency?: string
          customer_notes?: string | null
          delivered_at?: string | null
          discount?: number | null
          estimated_delivery_max?: string | null
          estimated_delivery_min?: string | null
          exchange_rate?: number | null
          gift_message?: string | null
          id?: string
          internal_notes?: string | null
          ip_address?: unknown
          is_gift?: boolean | null
          order_number: string
          paid_at?: string | null
          payment_id?: string | null
          payment_method?: string | null
          payment_order_id?: string | null
          payment_provider?: string | null
          payment_signature?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"] | null
          processing_at?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          razorpay_signature?: string | null
          refunded_at?: string | null
          shipped_at?: string | null
          shipping_address?: string | null
          shipping_address_line_1: string
          shipping_address_line_2?: string | null
          shipping_city: string
          shipping_cost?: number | null
          shipping_country?: string
          shipping_country_code?: string | null
          shipping_email: string
          shipping_method?: string | null
          shipping_name: string
          shipping_phone: string
          shipping_postal_code: string
          shipping_state: string
          shipping_zone_id?: string | null
          status?: Database["public"]["Enums"]["order_status"] | null
          subtotal: number
          tax?: number | null
          total: number
          total_in_usd?: number | null
          tracking_carrier?: string | null
          tracking_number?: string | null
          tracking_url?: string | null
          updated_at?: string | null
          user_agent?: string | null
          user_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          admin_notes?: string | null
          billing_address_line_1?: string | null
          billing_city?: string | null
          billing_country?: string | null
          billing_name?: string | null
          billing_postal_code?: string | null
          billing_same_as_shipping?: boolean | null
          billing_state?: string | null
          cancelled_at?: string | null
          confirmed_at?: string | null
          coupon_code?: string | null
          coupon_discount?: number | null
          coupon_id?: string | null
          created_at?: string | null
          currency?: string
          customer_notes?: string | null
          delivered_at?: string | null
          discount?: number | null
          estimated_delivery_max?: string | null
          estimated_delivery_min?: string | null
          exchange_rate?: number | null
          gift_message?: string | null
          id?: string
          internal_notes?: string | null
          ip_address?: unknown
          is_gift?: boolean | null
          order_number?: string
          paid_at?: string | null
          payment_id?: string | null
          payment_method?: string | null
          payment_order_id?: string | null
          payment_provider?: string | null
          payment_signature?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"] | null
          processing_at?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          razorpay_signature?: string | null
          refunded_at?: string | null
          shipped_at?: string | null
          shipping_address?: string | null
          shipping_address_line_1?: string
          shipping_address_line_2?: string | null
          shipping_city?: string
          shipping_cost?: number | null
          shipping_country?: string
          shipping_country_code?: string | null
          shipping_email?: string
          shipping_method?: string | null
          shipping_name?: string
          shipping_phone?: string
          shipping_postal_code?: string
          shipping_state?: string
          shipping_zone_id?: string | null
          status?: Database["public"]["Enums"]["order_status"] | null
          subtotal?: number
          tax?: number | null
          total?: number
          total_in_usd?: number | null
          tracking_carrier?: string | null
          tracking_number?: string | null
          tracking_url?: string | null
          updated_at?: string | null
          user_agent?: string | null
          user_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: []
      }
      pages: {
        Row: {
          content: string | null
          created_at: string | null
          created_by: string | null
          id: string
          is_published: boolean | null
          meta_description: string | null
          meta_title: string | null
          published_at: string | null
          slug: string
          title: string
          updated_at: string | null
        }
        Insert: {
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_published?: boolean | null
          meta_description?: string | null
          meta_title?: string | null
          published_at?: string | null
          slug: string
          title: string
          updated_at?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_published?: boolean | null
          meta_description?: string | null
          meta_title?: string | null
          published_at?: string | null
          slug?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      product_variants: {
        Row: {
          created_at: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          name: string
          price: number | null
          price_inr: number | null
          product_id: string
          sku: string | null
          sort_order: number | null
          stock_quantity: number | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name: string
          price?: number | null
          price_inr?: number | null
          product_id: string
          sku?: string | null
          sort_order?: number | null
          stock_quantity?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name?: string
          price?: number | null
          price_inr?: number | null
          product_id?: string
          sku?: string | null
          sort_order?: number | null
          stock_quantity?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          author: string | null
          badge: string | null
          barcode: string | null
          binding: string | null
          category: string | null
          category_id: string | null
          cost_price: number | null
          cost_price_inr: number | null
          cover_image_url: string | null
          created_at: string | null
          description: string | null
          dimensions_cm: string | null
          edition: string | null
          id: string
          images: string[] | null
          in_stock: boolean | null
          is_active: boolean | null
          is_bestseller: boolean | null
          is_digital: boolean | null
          is_featured: boolean | null
          is_new_arrival: boolean | null
          is_on_sale: boolean | null
          is_preorder: boolean | null
          isbn: string | null
          isbn_13: string | null
          language: string | null
          low_stock_threshold: number | null
          meta_description: string | null
          meta_keywords: string[] | null
          meta_title: string | null
          name: string
          pages: number | null
          preorder_date: string | null
          preview_pdf_url: string | null
          price: number
          price_inr: number
          publication_date: string | null
          published_at: string | null
          publisher: string | null
          rating: number | null
          reviews: number | null
          reviews_count: number | null
          ribbon_text: string | null
          sale_price: number | null
          sale_price_inr: number | null
          sales_count: number | null
          short_description: string | null
          sku: string | null
          slug: string | null
          stock_quantity: number | null
          tags: string[] | null
          updated_at: string | null
          video_url: string | null
          views_count: number | null
          weight_grams: number | null
          wishlist_count: number | null
        }
        Insert: {
          author?: string | null
          badge?: string | null
          barcode?: string | null
          binding?: string | null
          category?: string | null
          category_id?: string | null
          cost_price?: number | null
          cost_price_inr?: number | null
          cover_image_url?: string | null
          created_at?: string | null
          description?: string | null
          dimensions_cm?: string | null
          edition?: string | null
          id?: string
          images?: string[] | null
          in_stock?: boolean | null
          is_active?: boolean | null
          is_bestseller?: boolean | null
          is_digital?: boolean | null
          is_featured?: boolean | null
          is_new_arrival?: boolean | null
          is_on_sale?: boolean | null
          is_preorder?: boolean | null
          isbn?: string | null
          isbn_13?: string | null
          language?: string | null
          low_stock_threshold?: number | null
          meta_description?: string | null
          meta_keywords?: string[] | null
          meta_title?: string | null
          name?: string
          pages?: number | null
          preorder_date?: string | null
          preview_pdf_url?: string | null
          price?: number
          price_inr?: number
          publication_date?: string | null
          published_at?: string | null
          publisher?: string | null
          rating?: number | null
          reviews?: number | null
          reviews_count?: number | null
          ribbon_text?: string | null
          sale_price?: number | null
          sale_price_inr?: number | null
          sales_count?: number | null
          short_description?: string | null
          sku?: string | null
          slug?: string | null
          stock_quantity?: number | null
          tags?: string[] | null
          updated_at?: string | null
          video_url?: string | null
          views_count?: number | null
          weight_grams?: number | null
          wishlist_count?: number | null
        }
        Update: {
          author?: string | null
          badge?: string | null
          barcode?: string | null
          binding?: string | null
          category?: string | null
          category_id?: string | null
          cost_price?: number | null
          cost_price_inr?: number | null
          cover_image_url?: string | null
          created_at?: string | null
          description?: string | null
          dimensions_cm?: string | null
          edition?: string | null
          id?: string
          images?: string[] | null
          in_stock?: boolean | null
          is_active?: boolean | null
          is_bestseller?: boolean | null
          is_digital?: boolean | null
          is_featured?: boolean | null
          is_new_arrival?: boolean | null
          is_on_sale?: boolean | null
          is_preorder?: boolean | null
          isbn?: string | null
          isbn_13?: string | null
          language?: string | null
          low_stock_threshold?: number | null
          meta_description?: string | null
          meta_keywords?: string[] | null
          meta_title?: string | null
          name?: string
          pages?: number | null
          preorder_date?: string | null
          preview_pdf_url?: string | null
          price?: number
          price_inr?: number
          publication_date?: string | null
          published_at?: string | null
          publisher?: string | null
          rating?: number | null
          reviews?: number | null
          reviews_count?: number | null
          ribbon_text?: string | null
          sale_price?: number | null
          sale_price_inr?: number | null
          sales_count?: number | null
          short_description?: string | null
          sku?: string | null
          slug?: string | null
          stock_quantity?: number | null
          tags?: string[] | null
          updated_at?: string | null
          video_url?: string | null
          views_count?: number | null
          weight_grams?: number | null
          wishlist_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          date_of_birth: string | null
          email: string | null
          full_name: string | null
          gender: string | null
          id: string
          last_login_at: string | null
          login_count: number | null
          marketing_consent: boolean | null
          phone: string | null
          preferred_currency: string | null
          preferred_language: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          email?: string | null
          full_name?: string | null
          gender?: string | null
          id?: string
          last_login_at?: string | null
          login_count?: number | null
          marketing_consent?: boolean | null
          phone?: string | null
          preferred_currency?: string | null
          preferred_language?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          email?: string | null
          full_name?: string | null
          gender?: string | null
          id?: string
          last_login_at?: string | null
          login_count?: number | null
          marketing_consent?: boolean | null
          phone?: string | null
          preferred_currency?: string | null
          preferred_language?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          admin_responded_at: string | null
          admin_response: string | null
          cons: string[] | null
          content: string | null
          created_at: string | null
          helpful_count: number | null
          id: string
          images: string[] | null
          is_approved: boolean | null
          is_featured: boolean | null
          is_verified_purchase: boolean | null
          not_helpful_count: number | null
          order_id: string | null
          order_item_id: string | null
          product_id: string
          pros: string[] | null
          rating: number
          title: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          admin_responded_at?: string | null
          admin_response?: string | null
          cons?: string[] | null
          content?: string | null
          created_at?: string | null
          helpful_count?: number | null
          id?: string
          images?: string[] | null
          is_approved?: boolean | null
          is_featured?: boolean | null
          is_verified_purchase?: boolean | null
          not_helpful_count?: number | null
          order_id?: string | null
          order_item_id?: string | null
          product_id: string
          pros?: string[] | null
          rating: number
          title?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          admin_responded_at?: string | null
          admin_response?: string | null
          cons?: string[] | null
          content?: string | null
          created_at?: string | null
          helpful_count?: number | null
          id?: string
          images?: string[] | null
          is_approved?: boolean | null
          is_featured?: boolean | null
          is_verified_purchase?: boolean | null
          not_helpful_count?: number | null
          order_id?: string | null
          order_item_id?: string | null
          product_id?: string
          pros?: string[] | null
          rating?: number
          title?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      shipping_zones: {
        Row: {
          base_rate_inr: number | null
          base_rate_usd: number | null
          countries: string[] | null
          country_codes: string[] | null
          created_at: string | null
          estimated_days_max: number | null
          estimated_days_min: number | null
          free_shipping_threshold_inr: number | null
          free_shipping_threshold_usd: number | null
          id: string
          is_active: boolean | null
          name: string
          per_item_rate_inr: number | null
          per_item_rate_usd: number | null
          per_kg_rate_inr: number | null
          per_kg_rate_usd: number | null
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          base_rate_inr?: number | null
          base_rate_usd?: number | null
          countries?: string[] | null
          country_codes?: string[] | null
          created_at?: string | null
          estimated_days_max?: number | null
          estimated_days_min?: number | null
          free_shipping_threshold_inr?: number | null
          free_shipping_threshold_usd?: number | null
          id?: string
          is_active?: boolean | null
          name: string
          per_item_rate_inr?: number | null
          per_item_rate_usd?: number | null
          per_kg_rate_inr?: number | null
          per_kg_rate_usd?: number | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          base_rate_inr?: number | null
          base_rate_usd?: number | null
          countries?: string[] | null
          country_codes?: string[] | null
          created_at?: string | null
          estimated_days_max?: number | null
          estimated_days_min?: number | null
          free_shipping_threshold_inr?: number | null
          free_shipping_threshold_usd?: number | null
          id?: string
          is_active?: boolean | null
          name?: string
          per_item_rate_inr?: number | null
          per_item_rate_usd?: number | null
          per_kg_rate_inr?: number | null
          per_kg_rate_usd?: number | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      site_sections: {
        Row: {
          content: Json
          created_at: string | null
          id: string
          is_visible: boolean
          page: string
          section_key: string
          sort_order: number
          subtitle: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          content?: Json
          created_at?: string | null
          id?: string
          is_visible?: boolean
          page?: string
          section_key: string
          sort_order?: number
          subtitle?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          content?: Json
          created_at?: string | null
          id?: string
          is_visible?: boolean
          page?: string
          section_key?: string
          sort_order?: number
          subtitle?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_public: boolean | null
          key: string
          updated_at: string | null
          updated_by: string | null
          value: Json | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          key: string
          updated_at?: string | null
          updated_by?: string | null
          value?: Json | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          key?: string
          updated_at?: string | null
          updated_by?: string | null
          value?: Json | null
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          admin_notes: string | null
          assigned_to: string | null
          created_at: string | null
          email: string
          id: string
          message: string
          name: string
          order_id: string | null
          order_number: string | null
          phone: string | null
          priority: string | null
          product_id: string | null
          replied_at: string | null
          resolved_at: string | null
          status: Database["public"]["Enums"]["support_status"] | null
          subject: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          admin_notes?: string | null
          assigned_to?: string | null
          created_at?: string | null
          email: string
          id?: string
          message: string
          name: string
          order_id?: string | null
          order_number?: string | null
          phone?: string | null
          priority?: string | null
          product_id?: string | null
          replied_at?: string | null
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["support_status"] | null
          subject?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          admin_notes?: string | null
          assigned_to?: string | null
          created_at?: string | null
          email?: string
          id?: string
          message?: string
          name?: string
          order_id?: string | null
          order_number?: string | null
          phone?: string | null
          priority?: string | null
          product_id?: string | null
          replied_at?: string | null
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["support_status"] | null
          subject?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_messages_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      support_replies: {
        Row: {
          content: string
          created_at: string | null
          id: string
          is_from_admin: boolean | null
          message_id: string
          user_id: string | null
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          is_from_admin?: boolean | null
          message_id: string
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          is_from_admin?: boolean | null
          message_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_replies_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "support_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          granted_at: string | null
          granted_by: string | null
          id: string
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          user_id?: string
        }
        Relationships: []
      }
      wishlists: {
        Row: {
          created_at: string | null
          id: string
          notify_on_sale: boolean | null
          notify_on_stock: boolean | null
          product_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          notify_on_sale?: boolean | null
          notify_on_stock?: boolean | null
          product_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          notify_on_sale?: boolean | null
          notify_on_stock?: boolean | null
          product_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlists_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      decrement_stock: {
        Args: { p_product_id: string; p_qty: number }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      make_user_admin: { Args: { user_email: string }; Returns: undefined }
      uid: { Args: never; Returns: string }
    }
    Enums: {
      discount_type: "percentage" | "fixed_usd" | "fixed_inr"
      order_status:
        | "pending"
        | "confirmed"
        | "processing"
        | "shipped"
        | "delivered"
        | "cancelled"
        | "refunded"
      payment_status: "pending" | "paid" | "failed" | "refunded"
      support_status: "new" | "open" | "replied" | "closed"
      user_role: "customer" | "admin" | "super_admin"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      discount_type: ["percentage", "fixed_usd", "fixed_inr"],
      order_status: [
        "pending",
        "confirmed",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
        "refunded",
      ],
      payment_status: ["pending", "paid", "failed", "refunded"],
      support_status: ["new", "open", "replied", "closed"],
      user_role: ["customer", "admin", "super_admin"],
    },
  },
} as const
