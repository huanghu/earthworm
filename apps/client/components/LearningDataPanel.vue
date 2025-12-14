<template>
  <div class="learning-data-panel">
    <div v-if="isAuthenticated()">
      <section>
        <h2 class="text-xl font-medium">学习连续性</h2>
        <div
          v-if="loading"
          class="flex h-64 items-center justify-center"
        >
          <span class="loading loading-spinner loading-lg"></span>
        </div>
        <div
          v-else
          class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          <div class="rounded-lg bg-base-200 p-4">
            <h3 class="text-sm font-medium text-gray-500">当前连续天数</h3>
            <p class="mt-2 text-2xl font-bold">{{ currentStreak }}</p>
          </div>
          <div class="rounded-lg bg-base-200 p-4">
            <h3 class="text-sm font-medium text-gray-500">历史最长天数</h3>
            <p class="mt-2 text-2xl font-bold">{{ bestStreak }}</p>
          </div>
          <div class="rounded-lg bg-base-200 p-4">
            <h3 class="text-sm font-medium text-gray-500">今日打卡状态</h3>
            <p
              class="mt-2 text-xl font-bold"
              :class="todayCheckedIn ? 'text-green-500' : 'text-red-500'"
            >
              {{ todayCheckedIn ? "已打卡" : "未打卡" }}
            </p>
          </div>
        </div>
        <div class="mt-4 text-sm text-gray-600">
          <p>
            <strong>什么是连续学习天数？</strong> 连续学习天数是指您每天学习至少10分钟的连续天数。
          </p>
          <p class="mt-1"><strong>如何打卡？</strong> 每天有效学习时长达到10分钟即可打卡。</p>
          <p class="mt-1"><strong>何时会断签？</strong> 如果昨天未打卡，连续学习天数将重新计数。</p>
        </div>
      </section>
    </div>
    <div v-else>
      <section>
        <h2 class="text-xl font-medium">学习数据面板</h2>
        <div class="mt-4 rounded-lg bg-base-200 p-6">
          <p class="mb-4 text-lg font-medium">登录后查看您的学习数据</p>
          <p class="mb-4 text-gray-600">
            学习数据面板将帮助您跟踪学习进度，建立学习习惯并提升留存。
          </p>
          <button
            class="btn btn-primary"
            @click="signIn"
          >
            登录
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";

import { isAuthenticated, signIn } from "~/services/auth";
import { getLearningData } from "~/services/learningData";

const currentStreak = ref(0);
const bestStreak = ref(0);
const todayCheckedIn = ref(false);
const loading = ref(false);

onMounted(async () => {
  if (isAuthenticated()) {
    loading.value = true;
    try {
      const data = await getLearningData();
      currentStreak.value = data.currentStreak;
      bestStreak.value = data.bestStreak;
      todayCheckedIn.value = data.todayCheckedIn;
    } catch (error) {
      console.error("Failed to fetch learning data:", error);
    } finally {
      loading.value = false;
    }
  }
});
</script>

<style scoped>
.learning-data-panel {
  @apply space-y-6;
}
</style>
