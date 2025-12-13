import { Injectable } from "@nestjs/common";
import dayjs from "dayjs";
import { asc, eq } from "drizzle-orm";

import { DbService } from "../db/db.service";
import { learningSessions } from "../db/schema";

@Injectable()
export class LearningDataService {
  constructor(private readonly db: DbService) {}

  async getLearningData(userId: number) {
    // 获取用户的学习记录
    const learningRecords = await this.db.db
      .select()
      .from(learningSessions)
      .where(eq(learningSessions.userId, userId))
      .orderBy(asc(learningSessions.date));

    // 计算连续学习天数
    const currentStreak = this.calculateCurrentStreak(learningRecords);
    const bestStreak = this.calculateBestStreak(learningRecords);
    const todayCheckedIn = this.isTodayCheckedIn(learningRecords);

    return {
      currentStreak,
      bestStreak,
      todayCheckedIn,
    };
  }

  private calculateCurrentStreak(learningRecords: any[]) {
    if (learningRecords.length === 0) return 0;

    let streak = 0;
    let currentDate = dayjs().startOf("day");

    // 检查今天是否有学习记录
    const todayRecord = learningRecords.find(
      (record) => dayjs(record.date).isSame(currentDate, "day") && record.duration >= 10,
    );

    if (!todayRecord) return 0;

    streak = 1;

    // 检查连续天数
    for (let i = learningRecords.length - 2; i >= 0; i--) {
      const recordDate = dayjs(learningRecords[i].date).startOf("day");
      currentDate = currentDate.subtract(1, "day");

      if (recordDate.isSame(currentDate, "day") && learningRecords[i].duration >= 10) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }

  private calculateBestStreak(learningRecords: any[]) {
    if (learningRecords.length === 0) return 0;

    let bestStreak = 0;
    let currentStreak = 0;
    let previousDate: dayjs.Dayjs | null = null;

    for (const record of learningRecords) {
      if (record.duration < 10) continue;

      const recordDate = dayjs(record.date).startOf("day");

      if (previousDate === null) {
        currentStreak = 1;
      } else if (recordDate.isSame(previousDate.add(1, "day"), "day")) {
        currentStreak++;
      } else if (!recordDate.isSame(previousDate, "day")) {
        bestStreak = Math.max(bestStreak, currentStreak);
        currentStreak = 1;
      }

      previousDate = recordDate;
    }

    return Math.max(bestStreak, currentStreak);
  }

  private isTodayCheckedIn(learningRecords: any[]) {
    const today = dayjs().startOf("day");
    return learningRecords.some(
      (record) => dayjs(record.date).isSame(today, "day") && record.duration >= 10,
    );
  }
}
