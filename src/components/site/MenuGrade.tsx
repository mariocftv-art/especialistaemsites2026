import { Apple, ArrowLeft, Baby, Bath, Bean, Beef, Beer, BatteryFull, Brush, Candy, CakeSlice, Carrot, Coffee, Cookie, Croissant, CupSoda, Dessert, Droplets, Drumstick, Flame, House, IceCreamCone, LayoutGrid, LeafyGreen, Lightbulb, Martini, Milk, Package, PawPrint, Popcorn, Sandwich, Shirt, ShoppingBasket, Snowflake, Soup, Sparkles, SprayCan, Trash2, Utensils, Wheat, Wind, Wine, Zap, Footprints, Smile, Store, type LucideIcon } from "lucide-react";

const sa = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Ícone por nome de categoria/subcategoria (mercado, padaria, açougue). A primeira regra que casar vence. */
const REGRAS: [RegExp, LucideIcon][] = [
  [/hortifruti/, Carrot], [/fruta/, Apple], [/legume/, Carrot], [/verdura/, LeafyGreen],
  [/padaria|^paes/, Croissant], [/frios/, Sandwich], [/salgados$/, Croissant],
  [/acougue|carne/, Beef], [/frango/, Drumstick], [/outros tipos/, Flame],
  [/mercearia/, ShoppingBasket], [/arroz|feijao|graos/, Bean], [/massa/, Soup], [/farinha|acucar/, Wheat],
  [/oleo|azeite|vinagre/, Droplets], [/molho|tempero/, Flame], [/enlatado|conserva/, Package],
  [/cafe|cha|achocolat/, Coffee], [/matina|cereal/, Wheat], [/biscoito/, Cookie], [/sobremesa/, Dessert], [/doce/, CakeSlice],
  [/laticinio|leite/, Milk], [/iogurte/, Milk], [/queijo|requeij/, Milk], [/manteiga|margarina/, Milk],
  [/congelado/, Snowflake], [/sorvete/, IceCreamCone],
  [/refrigerante/, CupSoda], [/suco/, CupSoda], [/agua/, Droplets], [/energetico|isotonico/, Zap], [/cerveja/, Beer], [/vinho/, Wine], [/destilado/, Martini], [/bebida/, CupSoda],
  [/bomboniere|chocolate/, Candy], [/bala|goma/, Candy], [/salgadinho/, Popcorn],
  [/higiene bucal/, Smile], [/higiene/, Bath], [/cabelo/, Wind], [/banho|sabonete/, Bath], [/desodorante/, SprayCan], [/fralda|absorvente/, Baby], [/papel/, Package],
  [/limpeza/, Sparkles], [/roupa/, Shirt], [/louca/, Utensils], [/casa/, House], [/descartave/, Trash2],
  [/pet|racao|petisco/, PawPrint],
  [/utilidade|utensilio/, Brush], [/pilha|lampada/, Lightbulb], [/bateria/, BatteryFull], [/calcado/, Footprints],
];

export function iconeCategoria(nome: string): LucideIcon {
  const n = sa(nome);
  return REGRAS.find(([r]) => r.test(n))?.[1] ?? Store;
}

function Quadrado({ nome, Icone, ativo, onClick, pressed }: { nome: string; Icone: LucideIcon; ativo: boolean; onClick: () => void; pressed?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={pressed ?? ativo} className="tile-cat" data-ativo={ativo ? "sim" : undefined}>
      <Icone aria-hidden="true" className="tile-cat-ico" />
      <span className="tile-cat-nome">{nome}</span>
    </button>
  );
}

/** Menu "Modelo 2": grade de categorias com ícones; ao tocar, a mesma grade mostra a subpasta. */
export function MenuGrade({ cats, aba, nivel, subs, subSel, onCategoria, onSub, onVoltar }: {
  cats: string[]; aba: number; nivel: "cats" | "subs"; subs: string[]; subSel: string | null;
  onCategoria: (i: number) => void; onSub: (sb: string | null) => void; onVoltar: () => void;
}) {
  const atual = cats[aba];
  if (nivel === "subs" && subs.length) return (
    <div aria-label={`Subcategorias de ${atual}`}>
      <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1">
        <button type="button" onClick={onVoltar} className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-c1 bg-s-card px-4 text-sm font-bold text-c1 md:text-base">
          <ArrowLeft size={18} aria-hidden="true" />Voltar para categorias
        </button>
        <p className="text-sm md:text-base" role="status">Você está em: <strong>{atual}</strong>{subSel ? <> · <strong>{subSel}</strong></> : null}</p>
      </div>
      <div className="grade-cat">
        <Quadrado nome={`Tudo em ${atual}`} Icone={LayoutGrid} ativo={subSel === null} onClick={() => onSub(null)} />
        {subs.map((sb) => <Quadrado key={sb} nome={sb} Icone={iconeCategoria(sb)} ativo={subSel === sb} onClick={() => onSub(sb)} />)}
      </div>
    </div>
  );
  return (
    <div role="tablist" aria-label="Categorias" className="grade-cat">
      {cats.map((c, i) => (
        <button key={c} type="button" role="tab" id={`tab-${i}`} aria-selected={aba === i} aria-controls="painel-cat" onClick={() => onCategoria(i)} className="tile-cat" data-ativo={aba === i ? "sim" : undefined}>
          {(() => { const I = iconeCategoria(c); return <I aria-hidden="true" className="tile-cat-ico" />; })()}
          <span className="tile-cat-nome">{c}</span>
        </button>
      ))}
    </div>
  );
}
