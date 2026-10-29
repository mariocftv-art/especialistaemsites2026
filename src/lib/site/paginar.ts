/** PostgREST returns at most 1000 rows per request; fetch every page in order. */
export async function buscarTodos<T>(pagina: (de: number, ate: number) => PromiseLike<{ data: T[] | null; error: unknown }>, tamanho = 1000): Promise<T[]> {
  const out: T[] = [];
  for (let de = 0; ; de += tamanho) {
    const { data, error } = await pagina(de, de + tamanho - 1);
    if (error) throw error;
    out.push(...(data ?? []));
    if (!data || data.length < tamanho) return out;
  }
}
