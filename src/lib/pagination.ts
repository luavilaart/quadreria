/** Collect every ordered public-query page; never turn a later failure into partial results. */
export async function collectPages<T>(query: { range: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }> }, pageSize = 1000): Promise<{ data: T[]; error: null }> {
  const rows: T[] = [];
  for (let offset = 0; ; offset += pageSize) {
    const result = await query.range(offset, offset + pageSize - 1);
    if (result.error) throw new Error(result.error.message);
    if (!result.data) throw new Error('Public content query returned no result');
    rows.push(...result.data);
    if (result.data.length < pageSize) return { data: rows, error: null };
  }
}
