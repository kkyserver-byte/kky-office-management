export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: '14.18';
  };
  public: {
    Tables: {
      case_relations: {
        Row: {
          case_id: string;
          created_at: string;
          id: string;
          related_case_id: string;
          relation_type: string;
        };
        Insert: {
          case_id: string;
          created_at?: string;
          id?: string;
          related_case_id: string;
          relation_type: string;
        };
        Update: {
          case_id?: string;
          created_at?: string;
          id?: string;
          related_case_id?: string;
          relation_type?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'case_relations_case_id_fkey';
            columns: ['case_id'];
            isOneToOne: false;
            referencedRelation: 'cases';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'case_relations_related_case_id_fkey';
            columns: ['related_case_id'];
            isOneToOne: false;
            referencedRelation: 'cases';
            referencedColumns: ['id'];
          },
        ];
      };
      cases: {
        Row: {
          case_category: Database['public']['Enums']['case_category'];
          case_name: string;
          case_status: Database['public']['Enums']['case_status'];
          client_id: string;
          client_status: string | null;
          competent_authority: string;
          court_case_number: string;
          created_at: string;
          crim_id: string | null;
          id: string;
          instance: string | null;
          memo: string | null;
          other_party: string | null;
          updated_at: string;
        };
        Insert: {
          case_category: Database['public']['Enums']['case_category'];
          case_name: string;
          case_status?: Database['public']['Enums']['case_status'];
          client_id: string;
          client_status?: string | null;
          competent_authority: string;
          court_case_number: string;
          created_at?: string;
          crim_id?: string | null;
          id?: string;
          instance?: string | null;
          memo?: string | null;
          other_party?: string | null;
          updated_at?: string;
        };
        Update: {
          case_category?: Database['public']['Enums']['case_category'];
          case_name?: string;
          case_status?: Database['public']['Enums']['case_status'];
          client_id?: string;
          client_status?: string | null;
          competent_authority?: string;
          court_case_number?: string;
          created_at?: string;
          crim_id?: string | null;
          id?: string;
          instance?: string | null;
          memo?: string | null;
          other_party?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'cases_client_id_fkey';
            columns: ['client_id'];
            isOneToOne: false;
            referencedRelation: 'clients';
            referencedColumns: ['id'];
          },
        ];
      };
      clients: {
        Row: {
          created_at: string;
          email: string | null;
          id: string;
          memo: string | null;
          name: string;
          phone: string | null;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          email?: string | null;
          id?: string;
          memo?: string | null;
          name: string;
          phone?: string | null;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          email?: string | null;
          id?: string;
          memo?: string | null;
          name?: string;
          phone?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      confirmations: {
        Row: {
          case_id: string;
          confirmed_at: string | null;
          created_at: string;
          document_name: string;
          id: string;
          memo: string | null;
          requested_at: string;
          status: Database['public']['Enums']['confirmation_status'];
          updated_at: string;
        };
        Insert: {
          case_id: string;
          confirmed_at?: string | null;
          created_at?: string;
          document_name: string;
          id?: string;
          memo?: string | null;
          requested_at?: string;
          status?: Database['public']['Enums']['confirmation_status'];
          updated_at?: string;
        };
        Update: {
          case_id?: string;
          confirmed_at?: string | null;
          created_at?: string;
          document_name?: string;
          id?: string;
          memo?: string | null;
          requested_at?: string;
          status?: Database['public']['Enums']['confirmation_status'];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'confirmations_case_id_fkey';
            columns: ['case_id'];
            isOneToOne: false;
            referencedRelation: 'cases';
            referencedColumns: ['id'];
          },
        ];
      };
      receipts: {
        Row: {
          case_id: string;
          created_at: string;
          document_name: string;
          filing_status: boolean;
          id: string;
          memo: string | null;
          receipt_category: Database['public']['Enums']['receipt_category'];
          receipt_date: string;
          receipt_status: boolean;
          search_status: boolean;
          updated_at: string;
        };
        Insert: {
          case_id: string;
          created_at?: string;
          document_name: string;
          filing_status?: boolean;
          id?: string;
          memo?: string | null;
          receipt_category: Database['public']['Enums']['receipt_category'];
          receipt_date?: string;
          receipt_status?: boolean;
          search_status?: boolean;
          updated_at?: string;
        };
        Update: {
          case_id?: string;
          created_at?: string;
          document_name?: string;
          filing_status?: boolean;
          id?: string;
          memo?: string | null;
          receipt_category?: Database['public']['Enums']['receipt_category'];
          receipt_date?: string;
          receipt_status?: boolean;
          search_status?: boolean;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'receipts_case_id_fkey';
            columns: ['case_id'];
            isOneToOne: false;
            referencedRelation: 'cases';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      case_category:
        | 'criminal'
        | 'civil'
        | 'administrative'
        | 'family'
        | 'protection'
        | 'execution'
        | 'application'
        | 'rehabilitation'
        | 'bankruptcy'
        | 'non_contentious'
        | 'labor';
      case_status: 'in_progress' | 'finalized' | 'completed';
      confirmation_status: 'pending' | 'confirmed' | 'revision_requested';
      receipt_category:
        | 'electronic'
        | 'postal'
        | 'email'
        | 'duty_office'
        | 'court_submission'
        | 'civil_service';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  'public'
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] &
        DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] &
        DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema['Enums']
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      case_category: [
        'criminal',
        'civil',
        'administrative',
        'family',
        'protection',
        'execution',
        'application',
        'rehabilitation',
        'bankruptcy',
        'non_contentious',
        'labor',
      ],
      case_status: ['in_progress', 'finalized', 'completed'],
      confirmation_status: ['pending', 'confirmed', 'revision_requested'],
      receipt_category: [
        'electronic',
        'postal',
        'email',
        'duty_office',
        'court_submission',
        'civil_service',
      ],
    },
  },
} as const;
