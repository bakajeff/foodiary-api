import { Account } from "@application/entities/Account";
import { AccountRepository } from "../repositories/AccountRespository";
import { GoalRepository } from "../repositories/GoalRepository";
import { ProfileRepository } from "../repositories/ProfileRepository";
import { UnitOfWork } from "./UnitOfWork";
import { Goal } from "@application/entities/Goal";
import { Profile } from "@application/entities/Profile";
import { Injectable } from "@kernel/decorators/Injectable";

@Injectable()
export class SignUpUnitOfWork extends UnitOfWork {
  constructor(
    private readonly accountRepository: AccountRepository,
    private readonly profileRepository: ProfileRepository,
    private readonly goalRepository: GoalRepository,
  ) {
    super();
  }

  async run({ account, goal, profile }: SignUpUnitOfWork.RunParams) {
    this.addPut(this.accountRepository.getPutCommandInput(account));
    this.addPut(this.profileRepository.getPutCommandInput(profile));
    this.addPut(this.goalRepository.getPutCommandInput(goal));

    await this.commit();
  }
}

export namespace SignUpUnitOfWork {
  export type RunParams = {
    account: Account;
    goal: Goal;
    profile: Profile;
  };
}
