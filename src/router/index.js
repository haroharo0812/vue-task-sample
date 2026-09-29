/**
 * URL と画面の対応を決める。
 * ページ全体を読み込み直さずに、<RouterView /> の中身だけが入れ替わる。
 */
import { createRouter, createWebHistory } from 'vue-router';

import TaskListView from '../views/TaskListView.vue';

const routes = [
  {
    path: '/',
    name: 'tasks',
    component: TaskListView,
    meta: { title: '作業メモ' },
  },
  {
    path: '/tasks/:id',
    name: 'task-detail',
    // 必要になったときだけ読み込む（初回表示を軽くする）
    component: () => import('../views/TaskDetailView.vue'),
    meta: { title: '作業メモの詳細' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { title: 'このアプリについて' },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
