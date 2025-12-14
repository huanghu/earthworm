import { getToken } from "./auth";

export interface LearningData {
  currentStreak: number;
  bestStreak: number;
  todayCheckedIn: boolean;
}

export async function getLearningData(): Promise<LearningData> {
  const token = await getToken();
  const response = await fetch("/api/user/learning-data", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch learning data");
  }

  return response.json();
}
