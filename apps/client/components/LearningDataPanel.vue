<template>
  <div class="learning-data-panel">
    <h2 class="text-xl font-medium">学习数据面板</h2>

    <!-- 未登录用户 -->
    <div
      v-if="!isAuthenticated"
      class="p-8 text-center"
    >
      <p class="mb-4">登录后即可查看您的学习数据</p>
      <button
        class="btn btn-primary"
        @click="signIn"
      >
        立即登录
      </button>
    </div>

    <!-- 已登录用户 -->
    <div
      v-else
      class="space-y-8"
    >
      <!-- 连续学习 Streak -->
      <section>
        <h3 class="mb-4 text-lg font-medium">连续学习</h3>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div class="card bg-base-100 p-4 shadow-md">
            <div class="card-body">
              <h4 class="mb-1 text-sm text-gray-500">当前连续学习天数</h4>
              <p class="text-3xl font-bold">{{ currentStreak }}</p>
            </div>
          </div>
          <div class="card bg-base-100 p-4 shadow-md">
            <div class="card-body">
              <h4 class="mb-1 text-sm text-gray-500">历史最长连续天数</h4>
              <p class="text-3xl font-bold">{{ bestStreak }}</p>
            </div>
          </div>
          <div class="card bg-base-100 p-4 shadow-md">
            <div class="card-body">
              <h4 class="mb-1 text-sm text-gray-500">今日打卡状态</h4>
              <p
                class="text-xl font-bold"
                :class="todayCheckedIn ? 'text-green-500' : 'text-red-500'"
              >
                {{ todayCheckedIn ? "已打卡" : "未打卡" }}
              </p>
            </div>
          </div>
        </div>

        <!-- Streak 说明 -->
        <div class="mt-4 rounded-lg bg-base-100 p-4 shadow-md">
          <h4 class="mb-2 text-sm font-medium">什么是连续学习？</h4>
          <p class="text-sm text-gray-600">
            连续学习天数（Streak）是指您连续每天完成至少 10 分钟有效学习的天数。
            如果某一天未完成学习，连续天数将重置为 0。
          </p>
        </div>
      </section>

      <!-- 学习时长趋势 -->
      <section>
        <h3 class="mb-4 text-lg font-medium">学习时长趋势</h3>
        <div class="mb-4 flex space-x-4">
          <button
            class="btn btn-sm"
            :class="{ 'btn-active': timeRange === 'week' }"
            @click="timeRange = 'week'"
          >
            周
          </button>
          <button
            class="btn btn-sm"
            :class="{ 'btn-active': timeRange === 'month' }"
            @click="timeRange = 'month'"
          >
            月
          </button>
        </div>
        <!-- 这里可以添加图表展示学习时长趋势 -->
        <div class="card bg-base-100 p-4 shadow-md">
          <div class="card-body">
            <p class="text-gray-500">学习时长趋势图表（待实现）</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";

import { getHttp } from "~/api/http";
import { isAuthenticated as isUserAuthenticated, signIn } from "~/services/auth";

const isAuthenticated = isUserAuthenticated();
const currentStreak = ref(0);
const bestStreak = ref(0);
const todayCheckedIn = ref(false);
const timeRange = ref("week");

// 定义学习数据接口
interface LearningData {
  currentStreak: number;
  bestStreak: number;
  todayCheckedIn: boolean;
}

// 从后端获取学习数据
async function fetchLearningData() {
  if (!isAuthenticated) return;

  try {
    const http = getHttp();
    const data = await http<LearningData>("/user/learning-data", { method: "get" });
    currentStreak.value = data.currentStreak;
    bestStreak.value = data.bestStreak;
    todayCheckedIn.value = data.todayCheckedIn;
  } catch (error) {
    console.error("Failed to fetch learning data:", error);
  }
}

onMounted(() => {
  fetchLearningData();
});
</script>

<style scoped>
.learning-data-panel {
  @apply space-y-8;
}
</style>
