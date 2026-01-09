<template>
  <div class="hitokoto-container">
    <div class="hitokoto-card" :class="{ 'loading': isLoading }">
      <div class="quote-mark">"</div>
      <p class="hitokoto-text">{{ hitokotoText }}</p>
      <p class="hitokoto-detail" v-if="showDetail && hitokoto.from">
        <span class="divider">—</span>
        <span class="from">{{ hitokoto.from }}</span>
        <span v-if="hitokoto.from_who" class="author"> · {{ hitokoto.from_who }}</span>
      </p>
      <button class="refresh-btn" @click="fetchData" :disabled="isLoading" title="换一句">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 2v6h-6"></path>
          <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
          <path d="M3 22v-6h6"></path>
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<script>
import { defineComponent, ref, onMounted, watch } from 'vue';
import axios from 'axios';

export default defineComponent({
  name: 'HitokotoSentence',
  props: {
    apiUrl: { type: String, default: 'https://v1.hitokoto.cn' },
    params: { type: Object, default: () => ({}) },
    showDetail: { type: Boolean, default: true }
  },
  setup(props) {
    const hitokoto = ref({ hitokoto: '', from: '', from_who: '' });
    const hitokotoText = ref('');
    const isLoading = ref(false);
    const DEFAULT_TEXT = '时光不染，回忆不淡°';

    const fetchData = async () => {
      if (isLoading.value) return;
      isLoading.value = true;
      
      try {
        const response = await axios.get(props.apiUrl, {
          params: props.params,
          timeout: 3000
        });
        hitokoto.value = response.data;
        hitokotoText.value = response.data.hitokoto;
      } catch (error) {
        if (axios.isAxiosError(error) && (error.code === 'ECONNABORTED' || error.message?.includes('timeout'))) {
          hitokoto.value = { hitokoto: DEFAULT_TEXT, from: '', from_who: '' };
          hitokotoText.value = DEFAULT_TEXT;
        } else {
          console.error('Failed to fetch Hitokoto:', error);
          hitokotoText.value = DEFAULT_TEXT;
        }
      } finally {
        isLoading.value = false;
      }
    };

    onMounted(fetchData);
    watch(() => props.params, fetchData, { deep: true });

    return { hitokoto, hitokotoText, showDetail: props.showDetail, isLoading, fetchData };
  }
});
</script>

<style scoped>
.hitokoto-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 2rem;
}

.hitokoto-card {
  position: relative;
  padding: 2.5rem 3rem;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(59, 130, 246, 0.12);
  box-shadow: 
    0 8px 32px rgba(59, 130, 246, 0.08),
    0 2px 8px rgba(0, 0, 0, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  max-width: 700px;
  width: 100%;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.hitokoto-card:hover {
  transform: translateY(-4px);
  box-shadow: 
    0 20px 40px rgba(59, 130, 246, 0.12),
    0 8px 16px rgba(0, 0, 0, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.hitokoto-card.loading {
  opacity: 0.7;
}

.quote-mark {
  position: absolute;
  top: -10px;
  left: 20px;
  font-size: 5rem;
  font-family: 'Georgia', serif;
  color: rgba(59, 130, 246, 0.2);
  line-height: 1;
  pointer-events: none;
}

.hitokoto-text {
  font-size: 1.5rem;
  line-height: 1.8;
  margin-bottom: 1.5rem;
  color: #1e293b;
  font-weight: 400;
  letter-spacing: 0.02em;
  text-shadow: none;
}

.hitokoto-detail {
  font-size: 0.95rem;
  color: #64748b;
  text-align: right;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
}

.divider {
  color: rgba(59, 130, 246, 0.5);
}

.from {
  color: #3b82f6;
}

.author {
  color: #94a3b8;
}

.refresh-btn {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #3b82f6;
  transition: all 0.3s ease;
}

.refresh-btn:hover:not(:disabled) {
  background: rgba(59, 130, 246, 0.2);
  transform: rotate(180deg);
}

.refresh-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ===== 暗色模式样式 ===== */
:global(.dark) .hitokoto-card,
:global(.dark-mode) .hitokoto-card {
  background: rgba(30, 41, 59, 0.9);
  border-color: rgba(96, 165, 250, 0.2);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 2px 8px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

:global(.dark) .hitokoto-card:hover,
:global(.dark-mode) .hitokoto-card:hover {
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.4),
    0 8px 16px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

:global(.dark) .quote-mark,
:global(.dark-mode) .quote-mark {
  color: rgba(96, 165, 250, 0.25);
}

:global(.dark) .hitokoto-text,
:global(.dark-mode) .hitokoto-text {
  color: #e2e8f0;
}

:global(.dark) .hitokoto-detail,
:global(.dark-mode) .hitokoto-detail {
  color: #94a3b8;
}

:global(.dark) .from,
:global(.dark-mode) .from {
  color: #60a5fa;
}

:global(.dark) .author,
:global(.dark-mode) .author {
  color: #64748b;
}

:global(.dark) .divider,
:global(.dark-mode) .divider {
  color: rgba(96, 165, 250, 0.5);
}

:global(.dark) .refresh-btn,
:global(.dark-mode) .refresh-btn {
  background: rgba(59, 130, 246, 0.15);
  border-color: rgba(96, 165, 250, 0.3);
  color: #60a5fa;
}

:global(.dark) .refresh-btn:hover:not(:disabled),
:global(.dark-mode) .refresh-btn:hover:not(:disabled) {
  background: rgba(59, 130, 246, 0.25);
}

@media (max-width: 768px) {
  .hitokoto-card {
    padding: 2rem;
    margin: 0 1rem;
  }
  
  .hitokoto-text {
    font-size: 1.2rem;
  }
  
  .quote-mark {
    font-size: 3.5rem;
  }
}
</style>
