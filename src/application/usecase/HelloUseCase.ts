import { Injectable } from "@kernel/decorators/Injectable";

@Injectable()
export class HelloUseCase {
  async execute(input: HelloUseCase.Input): Promise<HelloUseCase.Output> {
    return {
      helloUseCase: "deu boa!",
    };
  }
}

export namespace HelloUseCase {
  export type Input = {
    email: string;
  };

  export type Output = {
    helloUseCase: "deu boa!";
  };
}
