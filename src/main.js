/**
 * アプリの入口。
 * Vue の本体を作り、状態の置き場（Pinia）と画面遷移（Vue Router）を組み込んでから
 * index.html の <div id="app"> の中へ描く。
 */
import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router/index.js';
import './styles.css';

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount('#app');
