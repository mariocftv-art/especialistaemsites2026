ALTER TABLE public.sites DROP CONSTRAINT IF EXISTS sites_menu_categorias_check;
ALTER TABLE public.sites ADD CONSTRAINT sites_menu_categorias_check CHECK (menu_categorias IS NULL OR menu_categorias IN ('linha','grade','lateral','suspensa','abas','misto'));
ALTER TABLE public.sites ADD COLUMN IF NOT EXISTS icones_categorias jsonb DEFAULT NULL;
COMMENT ON COLUMN public.sites.menu_categorias IS 'Catalog category menu: NULL = legacy pill row, linha, grade, lateral, suspensa, abas, misto.';
COMMENT ON COLUMN public.sites.icones_categorias IS 'Owner icon overrides per category/subcategory name: {"Nome": "icon-key" | "nenhum"}.';