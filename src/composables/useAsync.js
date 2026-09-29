/**
 * 「読み込み中」「失敗した」を毎回書かなくて済むようにまとめた関数。
 * 複数の画面から使い回すので composables フォルダーに置く。
 */
import { onMounted, ref } from 'vue';

export function useAsync(load, { immediate = true } = {}) {
  const data = ref(null);
  const loading = ref(false);
  const error = ref(null);

  async function run() {
    loading.value = true;
    error.value = null;
    try {
      data.value = await load();
    } catch (e) {
      error.value = e.message ?? String(e);
    } finally {
      loading.value = false;
    }
  }

  if (immediate) {
    onMounted(run);
  }

  return { data, loading, error, run };
}
