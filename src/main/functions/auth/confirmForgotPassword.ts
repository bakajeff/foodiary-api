import "reflect-metadata";

import { ConfirmForgotPasswordController } from "@application/controllers/auth/ConfirmForgotPasswordController";
import { lambdaHttpAdapter } from "@main/adapters/lambdaHttpAdapter";
import { Registry } from "@kernel/di/Registry";

const controller = Registry.getInstance().resolve(
  ConfirmForgotPasswordController,
);

export const handler = lambdaHttpAdapter(controller);
