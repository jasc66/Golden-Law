import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contacto/route";
import { resetMemoryRateLimit } from "@/lib/rate-limit";

const valid = { name: "Persona de prueba", contact: "prueba@ejemplo.com", area: "", message: "Mensaje de prueba suficiente", consent: true, company: "" };
const req = (body: unknown) => new Request("http://localhost/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

beforeEach(() => {
  resetMemoryRateLimit();
  for (const k of ["DATABASE_URL", "RESEND_API_KEY", "MAIL_FROM", "CONTACT_TO_EMAIL"]) vi.stubEnv(k, "");
});
afterEach(() => vi.unstubAllEnvs());

describe("/api/contacto", () => {
  it("rechaza datos inválidos", async () => {
    const res = await POST(req({ ...valid, consent: false }));
    expect(res.status).toBe(422);
  });

  it("ignora en silencio a los bots (campo trampa)", async () => {
    const res = await POST(req({ ...valid, company: "spam" }));
    expect(await res.json()).toEqual({ ok: true });
  });

  it("en modo demo responde éxito sin reenviar nada", async () => {
    vi.stubEnv("CONTACT_WEBHOOK_URL", "");
    vi.stubEnv("CONTACT_DEMO_MODE", "true");
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const res = await POST(req(valid));
    expect(await res.json()).toEqual({ ok: true, demo: true });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("en producción sin webhook avisa del error en vez de perder la consulta", async () => {
    vi.stubEnv("CONTACT_WEBHOOK_URL", "");
    vi.stubEnv("CONTACT_DEMO_MODE", "false");
    vi.stubEnv("NODE_ENV", "production");
    const res = await POST(req(valid));
    expect(res.status).toBe(503);
  });
});
