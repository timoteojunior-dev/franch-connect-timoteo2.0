import { describe, expect, it } from "vitest";
import { progressStorageKey } from "./progress-storage";

describe("isolamento do progresso entre contas", () => {
  it("gera uma chave privada para cada utilizador autenticado", () => {
    expect(progressStorageKey("aluno-001")).toBe("fplus-progress-v1:aluno-001");
    expect(progressStorageKey("professor-002")).toBe("fplus-progress-v1:professor-002");
    expect(progressStorageKey("aluno-001")).not.toBe(progressStorageKey("professor-002"));
  });

  it("mantém o progresso de visitantes separado das contas", () => {
    expect(progressStorageKey(null)).toBe("fplus-progress-v1:guest");
    expect(progressStorageKey(null)).not.toBe(progressStorageKey("aluno-001"));
  });
});
