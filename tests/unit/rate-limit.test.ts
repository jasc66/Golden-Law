import { beforeEach, describe, expect, it } from "vitest";
import { allowRequest, RATE_LIMIT, resetMemoryRateLimit, visitorKey } from "@/lib/rate-limit";

beforeEach(() => resetMemoryRateLimit());

describe("límite de envíos (sin base de datos)", () => {
  it("permite el máximo y luego bloquea", async () => {
    const key = visitorKey("203.0.113.5", "prueba");
    for (let i = 0; i < RATE_LIMIT.max; i++) expect(await allowRequest(key, 1000)).toBe(true);
    expect(await allowRequest(key, 1000)).toBe(false);
  });

  it("se reinicia al pasar la ventana", async () => {
    const key = visitorKey("203.0.113.6", "prueba");
    for (let i = 0; i <= RATE_LIMIT.max; i++) await allowRequest(key, 1000);
    expect(await allowRequest(key, 1000 + RATE_LIMIT.windowMs + 1)).toBe(true);
  });

  it("no guarda la IP: la clave es un hash", () => {
    const key = visitorKey("203.0.113.7", "prueba");
    expect(key).not.toContain("203.0.113.7");
    expect(key).toMatch(/^[0-9a-f]{32}$/);
  });
});
