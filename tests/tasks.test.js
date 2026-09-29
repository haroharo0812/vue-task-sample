/**
 * ストアの動きを確かめるテスト。
 * 画面を出さずに、値の出入りだけを見る。
 */
import { describe, expect, it, beforeEach } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';

import { useTaskStore } from '../src/stores/tasks.js';

describe('作業メモのストア', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('追加すると未完了の件数が増える', async () => {
    const store = useTaskStore();
    expect(store.remaining).toBe(0);

    await store.add('見積書を作る');

    expect(store.items).toHaveLength(1);
    expect(store.remaining).toBe(1);
  });

  it('空白だけの入力は追加しない', async () => {
    const store = useTaskStore();
    await store.add('   ');
    expect(store.items).toHaveLength(0);
  });

  it('完了にすると未完了の件数が減る', async () => {
    const store = useTaskStore();
    await store.add('検収書を送る');
    const id = store.items[0].id;

    await store.toggle(id);

    expect(store.find(id).done).toBe(true);
    expect(store.remaining).toBe(0);
  });
});
