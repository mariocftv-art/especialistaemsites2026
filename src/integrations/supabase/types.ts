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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      avaliacoes: {
        Row: {
          autor: string
          estrelas: number
          exemplo: boolean
          id: string
          quando: string | null
          site_id: string
          texto: string
        }
        Insert: {
          autor: string
          estrelas?: number
          exemplo?: boolean
          id?: string
          quando?: string | null
          site_id: string
          texto: string
        }
        Update: {
          autor?: string
          estrelas?: number
          exemplo?: boolean
          id?: string
          quando?: string | null
          site_id?: string
          texto?: string
        }
        Relationships: [
          {
            foreignKeyName: "avaliacoes_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      configuracoes: {
        Row: {
          cor_painel: string | null
          endereco_publico: string | null
          id: number
          mensagem_envio: string | null
          mensagem_whatsapp: string | null
          modelo_padrao: string | null
          nome_agencia: string | null
          whatsapp: string | null
        }
        Insert: {
          cor_painel?: string | null
          endereco_publico?: string | null
          id?: number
          mensagem_envio?: string | null
          mensagem_whatsapp?: string | null
          modelo_padrao?: string | null
          nome_agencia?: string | null
          whatsapp?: string | null
        }
        Update: {
          cor_painel?: string | null
          endereco_publico?: string | null
          id?: number
          mensagem_envio?: string | null
          mensagem_whatsapp?: string | null
          modelo_padrao?: string | null
          nome_agencia?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      demonstracao: {
        Row: {
          assinatura: string
          ativa: boolean
          id: number
          subtitulo: string
          texto_planos: string
          texto_valores: string
          titulo: string
          titulo_como: string
          titulo_final: string
          titulo_inclui: string
          titulo_vantagens: string
          whatsapp: string
        }
        Insert: {
          assinatura?: string
          ativa?: boolean
          id?: number
          subtitulo?: string
          texto_planos?: string
          texto_valores?: string
          titulo?: string
          titulo_como?: string
          titulo_final?: string
          titulo_inclui?: string
          titulo_vantagens?: string
          whatsapp?: string
        }
        Update: {
          assinatura?: string
          ativa?: boolean
          id?: number
          subtitulo?: string
          texto_planos?: string
          texto_valores?: string
          titulo?: string
          titulo_como?: string
          titulo_final?: string
          titulo_inclui?: string
          titulo_vantagens?: string
          whatsapp?: string
        }
        Relationships: []
      }
      demonstracao_sites: {
        Row: {
          estilo: string
          id: string
          ordem: number
          site_id: string
        }
        Insert: {
          estilo?: string
          id?: string
          ordem?: number
          site_id: string
        }
        Update: {
          estilo?: string
          id?: string
          ordem?: number
          site_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "demonstracao_sites_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: true
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      fotos: {
        Row: {
          id: string
          legenda: string | null
          ordem: number
          site_id: string
          tipo: string
          url: string
          url_original: string | null
        }
        Insert: {
          id?: string
          legenda?: string | null
          ordem?: number
          site_id: string
          tipo: string
          url: string
          url_original?: string | null
        }
        Update: {
          id?: string
          legenda?: string | null
          ordem?: number
          site_id?: string
          tipo?: string
          url?: string
          url_original?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fotos_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      historico: {
        Row: {
          acao: string
          area: string
          autor: string | null
          id: number
          quando: string
          rotulo: string | null
          site_id: string | null
        }
        Insert: {
          acao: string
          area: string
          autor?: string | null
          id?: never
          quando?: string
          rotulo?: string | null
          site_id?: string | null
        }
        Update: {
          acao?: string
          area?: string
          autor?: string | null
          id?: never
          quando?: string
          rotulo?: string | null
          site_id?: string | null
        }
        Relationships: []
      }
      orcamentos: {
        Row: {
          anterior_id: string | null
          assinado_em: string | null
          assinado_nome: string | null
          assinatura: string | null
          cliente_email: string
          cliente_nome: string
          cliente_telefone: string
          codigo: string
          condicoes: string
          criado_em: string
          garantia: string
          id: string
          itens: Json
          mensagem: string
          servico: string
          site_id: string
          status: string
          total: number
          validade_dias: number
          versao: number
        }
        Insert: {
          anterior_id?: string | null
          assinado_em?: string | null
          assinado_nome?: string | null
          assinatura?: string | null
          cliente_email?: string
          cliente_nome: string
          cliente_telefone?: string
          codigo: string
          condicoes?: string
          criado_em?: string
          garantia?: string
          id?: string
          itens?: Json
          mensagem?: string
          servico?: string
          site_id: string
          status?: string
          total?: number
          validade_dias?: number
          versao?: number
        }
        Update: {
          anterior_id?: string | null
          assinado_em?: string | null
          assinado_nome?: string | null
          assinatura?: string | null
          cliente_email?: string
          cliente_nome?: string
          cliente_telefone?: string
          codigo?: string
          condicoes?: string
          criado_em?: string
          garantia?: string
          id?: string
          itens?: Json
          mensagem?: string
          servico?: string
          site_id?: string
          status?: string
          total?: number
          validade_dias?: number
          versao?: number
        }
        Relationships: [
          {
            foreignKeyName: "orcamentos_anterior_id_fkey"
            columns: ["anterior_id"]
            isOneToOne: false
            referencedRelation: "orcamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orcamentos_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      pedidos: {
        Row: {
          atendido: boolean
          atendido_em: string | null
          cliente_nome: string
          cliente_telefone: string
          codigo: string
          criado_em: string
          extra: Json
          foto_url: string | null
          id: string
          itens: Json
          mensagem: string
          site_id: string
          tipo: string
          total: string
        }
        Insert: {
          atendido?: boolean
          atendido_em?: string | null
          cliente_nome: string
          cliente_telefone?: string
          codigo: string
          criado_em?: string
          extra?: Json
          foto_url?: string | null
          id?: string
          itens?: Json
          mensagem?: string
          site_id: string
          tipo?: string
          total?: string
        }
        Update: {
          atendido?: boolean
          atendido_em?: string | null
          cliente_nome?: string
          cliente_telefone?: string
          codigo?: string
          criado_em?: string
          extra?: Json
          foto_url?: string | null
          id?: string
          itens?: Json
          mensagem?: string
          site_id?: string
          tipo?: string
          total?: string
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      perguntas: {
        Row: {
          id: string
          ordem: number
          pergunta: string
          resposta: string
          site_id: string
        }
        Insert: {
          id?: string
          ordem?: number
          pergunta: string
          resposta: string
          site_id: string
        }
        Update: {
          id?: string
          ordem?: number
          pergunta?: string
          resposta?: string
          site_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "perguntas_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      produtos: {
        Row: {
          a_partir_de: boolean
          ativo: boolean
          categoria: string
          codigo_barras: string | null
          data_produto: string | null
          descricao: string | null
          dias: number[]
          forma_venda: string | null
          foto_exemplo: boolean
          foto_url: string | null
          id: string
          mostrar_data: boolean
          nome: string
          ordem: number
          peso_unidade_g: number | null
          preco: number
          preco_promocional: number | null
          preco_texto: string | null
          site_id: string
          subcategoria: string | null
          tag: string | null
          unidade: string | null
        }
        Insert: {
          a_partir_de?: boolean
          ativo?: boolean
          categoria?: string
          codigo_barras?: string | null
          data_produto?: string | null
          descricao?: string | null
          dias?: number[]
          forma_venda?: string | null
          foto_exemplo?: boolean
          foto_url?: string | null
          id?: string
          mostrar_data?: boolean
          nome: string
          ordem?: number
          peso_unidade_g?: number | null
          preco?: number
          preco_promocional?: number | null
          preco_texto?: string | null
          site_id: string
          subcategoria?: string | null
          tag?: string | null
          unidade?: string | null
        }
        Update: {
          a_partir_de?: boolean
          ativo?: boolean
          categoria?: string
          codigo_barras?: string | null
          data_produto?: string | null
          descricao?: string | null
          dias?: number[]
          forma_venda?: string | null
          foto_exemplo?: boolean
          foto_url?: string | null
          id?: string
          mostrar_data?: boolean
          nome?: string
          ordem?: number
          peso_unidade_g?: number | null
          preco?: number
          preco_promocional?: number | null
          preco_texto?: string | null
          site_id?: string
          subcategoria?: string | null
          tag?: string | null
          unidade?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "produtos_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      promocoes: {
        Row: {
          ativa: boolean
          criado_em: string
          fim: string
          id: string
          inicio: string
          mensagem: string
          preco_promo: number
          produto_nome: string
          site_id: string
        }
        Insert: {
          ativa?: boolean
          criado_em?: string
          fim?: string
          id?: string
          inicio?: string
          mensagem?: string
          preco_promo: number
          produto_nome: string
          site_id: string
        }
        Update: {
          ativa?: boolean
          criado_em?: string
          fim?: string
          id?: string
          inicio?: string
          mensagem?: string
          preco_promo?: number
          produto_nome?: string
          site_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promocoes_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      secoes_texto: {
        Row: {
          chave: string
          site_id: string
          valor: string
        }
        Insert: {
          chave: string
          site_id: string
          valor?: string
        }
        Update: {
          chave?: string
          site_id?: string
          valor?: string
        }
        Relationships: [
          {
            foreignKeyName: "secoes_texto_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      site_valores: {
        Row: {
          a_partir_de: boolean
          atualizado_em: string
          mostrar_publico: boolean
          site_id: string
          valor_promocional: number | null
          valor_real: number | null
        }
        Insert: {
          a_partir_de?: boolean
          atualizado_em?: string
          mostrar_publico?: boolean
          site_id: string
          valor_promocional?: number | null
          valor_real?: number | null
        }
        Update: {
          a_partir_de?: boolean
          atualizado_em?: string
          mostrar_publico?: boolean
          site_id?: string
          valor_promocional?: number | null
          valor_real?: number | null
        }
        Relationships: []
      }
      sites: {
        Row: {
          aceitar_encomendas: boolean
          ano_inicio: number | null
          arte_grafite: Json | null
          arte_pintura: boolean
          atualizado_em: string
          aviso_sem_foto: boolean
          bloquear_por_dia: boolean
          cnpj: string | null
          codigo_barras_modo: string
          cor_destaque: string | null
          cor_fundo_escuro: string | null
          cor_principal: string | null
          cores_extra: Json
          criado_em: string
          descricao: string | null
          dominio_cliente: string | null
          dono_nome: string | null
          dono_telefone: string | null
          eh_modelo: boolean
          email: string | null
          endereco: string | null
          entrega: boolean
          estilo_capa: string | null
          estrutura_categorias: Json
          facebook: string | null
          fixado: boolean
          fonte_texto: string | null
          fonte_titulo: string | null
          formas_pagamento: Json
          frase_marca: string | null
          fundo_neutro: boolean
          gestao: string
          horarios: Json
          icones_categorias: Json | null
          id: string
          impressao_auto: boolean
          impressao_codigos: boolean
          impressao_termica: boolean
          instagram: string | null
          link_maps: string | null
          logo_sobre: boolean
          logo_titulo: boolean
          logo_url: string | null
          menu_categorias: string | null
          miniatura_url: string | null
          modelo_visual: string
          mostrar_assinatura: boolean
          mostrar_datas: boolean
          mostrar_demo: boolean
          mostrar_mapa: boolean
          mostrar_personalizador: boolean
          nicho: string | null
          nome: string
          nota_google: number | null
          og_image_url: string | null
          orcamento_condicoes: string | null
          orcamento_garantia: string | null
          orcamento_validade: number
          pacote_ia: Json | null
          prefixo_pedido: string | null
          pwa_colunas: number | null
          razao_social: string | null
          retirada: boolean
          slogan: string | null
          slug: string
          status: string
          telefone_fixo: string | null
          telegram: string | null
          tema_padrao: string
          tipo: string
          tipo_card: string
          total_avaliacoes: number | null
          url_externa: string | null
          url_publicada: string | null
          videos: Json
          whatsapp: string | null
        }
        Insert: {
          aceitar_encomendas?: boolean
          ano_inicio?: number | null
          arte_grafite?: Json | null
          arte_pintura?: boolean
          atualizado_em?: string
          aviso_sem_foto?: boolean
          bloquear_por_dia?: boolean
          cnpj?: string | null
          codigo_barras_modo?: string
          cor_destaque?: string | null
          cor_fundo_escuro?: string | null
          cor_principal?: string | null
          cores_extra?: Json
          criado_em?: string
          descricao?: string | null
          dominio_cliente?: string | null
          dono_nome?: string | null
          dono_telefone?: string | null
          eh_modelo?: boolean
          email?: string | null
          endereco?: string | null
          entrega?: boolean
          estilo_capa?: string | null
          estrutura_categorias?: Json
          facebook?: string | null
          fixado?: boolean
          fonte_texto?: string | null
          fonte_titulo?: string | null
          formas_pagamento?: Json
          frase_marca?: string | null
          fundo_neutro?: boolean
          gestao?: string
          horarios?: Json
          icones_categorias?: Json | null
          id?: string
          impressao_auto?: boolean
          impressao_codigos?: boolean
          impressao_termica?: boolean
          instagram?: string | null
          link_maps?: string | null
          logo_sobre?: boolean
          logo_titulo?: boolean
          logo_url?: string | null
          menu_categorias?: string | null
          miniatura_url?: string | null
          modelo_visual?: string
          mostrar_assinatura?: boolean
          mostrar_datas?: boolean
          mostrar_demo?: boolean
          mostrar_mapa?: boolean
          mostrar_personalizador?: boolean
          nicho?: string | null
          nome: string
          nota_google?: number | null
          og_image_url?: string | null
          orcamento_condicoes?: string | null
          orcamento_garantia?: string | null
          orcamento_validade?: number
          pacote_ia?: Json | null
          prefixo_pedido?: string | null
          pwa_colunas?: number | null
          razao_social?: string | null
          retirada?: boolean
          slogan?: string | null
          slug: string
          status?: string
          telefone_fixo?: string | null
          telegram?: string | null
          tema_padrao?: string
          tipo?: string
          tipo_card?: string
          total_avaliacoes?: number | null
          url_externa?: string | null
          url_publicada?: string | null
          videos?: Json
          whatsapp?: string | null
        }
        Update: {
          aceitar_encomendas?: boolean
          ano_inicio?: number | null
          arte_grafite?: Json | null
          arte_pintura?: boolean
          atualizado_em?: string
          aviso_sem_foto?: boolean
          bloquear_por_dia?: boolean
          cnpj?: string | null
          codigo_barras_modo?: string
          cor_destaque?: string | null
          cor_fundo_escuro?: string | null
          cor_principal?: string | null
          cores_extra?: Json
          criado_em?: string
          descricao?: string | null
          dominio_cliente?: string | null
          dono_nome?: string | null
          dono_telefone?: string | null
          eh_modelo?: boolean
          email?: string | null
          endereco?: string | null
          entrega?: boolean
          estilo_capa?: string | null
          estrutura_categorias?: Json
          facebook?: string | null
          fixado?: boolean
          fonte_texto?: string | null
          fonte_titulo?: string | null
          formas_pagamento?: Json
          frase_marca?: string | null
          fundo_neutro?: boolean
          gestao?: string
          horarios?: Json
          icones_categorias?: Json | null
          id?: string
          impressao_auto?: boolean
          impressao_codigos?: boolean
          impressao_termica?: boolean
          instagram?: string | null
          link_maps?: string | null
          logo_sobre?: boolean
          logo_titulo?: boolean
          logo_url?: string | null
          menu_categorias?: string | null
          miniatura_url?: string | null
          modelo_visual?: string
          mostrar_assinatura?: boolean
          mostrar_datas?: boolean
          mostrar_demo?: boolean
          mostrar_mapa?: boolean
          mostrar_personalizador?: boolean
          nicho?: string | null
          nome?: string
          nota_google?: number | null
          og_image_url?: string | null
          orcamento_condicoes?: string | null
          orcamento_garantia?: string | null
          orcamento_validade?: number
          pacote_ia?: Json | null
          prefixo_pedido?: string | null
          pwa_colunas?: number | null
          razao_social?: string | null
          retirada?: boolean
          slogan?: string | null
          slug?: string
          status?: string
          telefone_fixo?: string | null
          telegram?: string | null
          tema_padrao?: string
          tipo?: string
          tipo_card?: string
          total_avaliacoes?: number | null
          url_externa?: string | null
          url_publicada?: string | null
          videos?: Json
          whatsapp?: string | null
        }
        Relationships: []
      }
      solicitacoes_site: {
        Row: {
          criado_em: string
          estilo_categoria: string
          estilo_nome: string
          estilo_slug: string
          estilo_url: string
          horarios: string
          id: string
          nome: string
          origem: string
          ramo: string
          site_id: string | null
          status: string
          whatsapp: string
        }
        Insert: {
          criado_em?: string
          estilo_categoria: string
          estilo_nome: string
          estilo_slug: string
          estilo_url: string
          horarios: string
          id?: string
          nome: string
          origem?: string
          ramo: string
          site_id?: string | null
          status?: string
          whatsapp: string
        }
        Update: {
          criado_em?: string
          estilo_categoria?: string
          estilo_nome?: string
          estilo_slug?: string
          estilo_url?: string
          horarios?: string
          id?: string
          nome?: string
          origem?: string
          ramo?: string
          site_id?: string | null
          status?: string
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "solicitacoes_site_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          site_id: string | null
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          site_id?: string | null
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          site_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      adicionar_dono: {
        Args: { _email: string; _site_id: string }
        Returns: string
      }
      assinar_orcamento: {
        Args: { _assinatura: string; _id: string; _nome: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      listar_donos: {
        Args: { _site_id: string }
        Returns: {
          email: string
          user_id: string
        }[]
      }
      meus_sites: { Args: never; Returns: string[] }
      pode_editar_site: { Args: { _site_id: string }; Returns: boolean }
      rastrear_pedido: {
        Args: { _codigo: string; _site_id: string }
        Returns: {
          atendido: boolean
          atendido_em: string
          codigo: string
          criado_em: string
          tipo: string
        }[]
      }
      remover_dono: {
        Args: { _site_id: string; _user_id: string }
        Returns: string
      }
      trocar_dono: {
        Args: { _email: string; _site_id: string }
        Returns: string
      }
      valor_site_publico: {
        Args: { _slug: string }
        Returns: {
          a_partir_de: boolean
          valor_promocional: number
          valor_real: number
        }[]
      }
      ver_orcamento: {
        Args: { _id: string }
        Returns: {
          anterior_id: string | null
          assinado_em: string | null
          assinado_nome: string | null
          assinatura: string | null
          cliente_email: string
          cliente_nome: string
          cliente_telefone: string
          codigo: string
          condicoes: string
          criado_em: string
          garantia: string
          id: string
          itens: Json
          mensagem: string
          servico: string
          site_id: string
          status: string
          total: number
          validade_dias: number
          versao: number
        }[]
        SetofOptions: {
          from: "*"
          to: "orcamentos"
          isOneToOne: false
          isSetofReturn: true
        }
      }
    }
    Enums: {
      app_role: "admin" | "user" | "dono"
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
      app_role: ["admin", "user", "dono"],
    },
  },
} as const
