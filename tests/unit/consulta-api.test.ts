import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/consulta/route";
import { GET as purge } from "@/app/api/cron/purge/route";
import { resetMemoryRateLimit } from "@/lib/rate-limit";

const valid = {
  area: "derecho-laboral", urgency: "pronto", answers: { lado: "Empresa" }, name: "Persona de prueba",
  contact: "prueba@ejemplo.com", channel: "correo", message: "Necesito revisar un despido.", consent: true, company: "", elapsedMs: 9000,
};
const req = (body: unknown, ip = "198.51.100.1") =>
  new Request("http://localhost/api/consulta", { method: "POST", headers: { "Content-Type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify(body) });

beforeEach(() => {
  resetMemoryRateLimit();
  for (const k of ["DATABASE_URL", "RESEND_API_KEY", "MAIL_FROM", "CONTACT_TO_EMAIL", "CONTACT_WEBHOOK_URL"]) vi.stubEnv(k, "");
  vi.stubEnv("CONTACT_DEMO_MODE", "true");
});
afterEach(() => vi.unstubAllEnvs());

describe("/api/consulta", () => {
  it("acepta una consulta válida (modo demo)", async () => {
    const res = await POST(req(valid));
    expect(await res.json()).toEqual({ ok: true, demo: true });
  });

  it("rechaza respuestas que no corresponden al área", async () => {
    const res = await POST(req({ ...valid, answers: { lado: "Inventada" } }));
    expect(res.status).toBe(422);
    expect(await res.json()).toMatchObject({ fields: ["answers"], answers: ["lado"] });
  });

  it("trata como bot un envío instantáneo o con el campo trampa", async () => {
    expect(await (await POST(req({ ...valid, elapsedMs: 500 }))).json()).toEqual({ ok: true });
    expect(await (await POST(req({ ...valid, company: "spam" }))).json()).toEqual({ ok: true });
  });

  it("limita los envíos por visitante", async () => {
    for (let i = 0; i < 5; i++) expect((await POST(req(valid, "198.51.100.9"))).status).toBe(200);
    const res = await POST(req(valid, "198.51.100.9"));
    expect(res.status).toBe(429);
    expect((await POST(req(valid, "198.51.100.10"))).status).toBe(200);
  });
});

describe("/api/cron/purge", () => {
  it("exige el secreto", async () => {
    vi.stubEnv("CRON_SECRET", "s3creto");
    expect((await purge(new Request("http://localhost/api/cron/purge"))).status).toBe(401);
    const ok = await purge(new Request("http://localhost/api/cron/purge", { headers: { authorization: "Bearer s3creto" } }));
    expect(await ok.json()).toEqual({ ok: true, sinBaseDeDatos: true });
  });

  it("sin secreto configurado no corre", async () => {
    vi.stubEnv("CRON_SECRET", "");
    expect((await purge(new Request("http://localhost/api/cron/purge", { headers: { authorization: "Bearer " } }))).status).toBe(401);
  });
});
