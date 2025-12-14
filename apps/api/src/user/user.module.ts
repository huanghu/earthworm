import { Module } from "@nestjs/common";

import { LogtoModule } from "../logto/logto.module";
import { MembershipModule } from "../membership/membership.module";
import { UserCourseProgressModule } from "../user-course-progress/user-course-progress.module";
import { LearningDataController } from "./learning-data.controller";
import { LearningDataService } from "./learning-data.service";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";

@Module({
  imports: [LogtoModule, UserCourseProgressModule, MembershipModule],
  providers: [UserService, LearningDataService],
  controllers: [UserController, LearningDataController],
  exports: [UserService, LearningDataService],
})
export class UserModule {}
