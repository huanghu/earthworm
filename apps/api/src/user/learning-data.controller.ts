import { Controller, Get, UseGuards } from "@nestjs/common";

import { AuthGuard } from "../auth/auth.guard";
import { User } from "./decorators/user.decorator";
import { UserEntity } from "./entities/user.entity";
import { LearningDataService } from "./learning-data.service";

@Controller("user/learning-data")
@UseGuards(AuthGuard)
export class LearningDataController {
  constructor(private readonly learningDataService: LearningDataService) {}

  @Get()
  async getLearningData(@User() user: UserEntity) {
    return this.learningDataService.getLearningData(user.userId);
  }
}
