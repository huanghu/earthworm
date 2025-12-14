import { Injectable } from "@nestjs/common";

import { DbService } from "../db/db.service";

@Injectable()
export class LearningDataService {
  constructor(private readonly dbService: DbService) {}

  async getLearningData(userId: string) {
    // 模拟获取学习数据
    return {
      currentStreak: 5,
      bestStreak: 10,
      todayCheckedIn: true,
    };
  }
}
