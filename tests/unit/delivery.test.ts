import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const queries: { text: string; values: unknown[] }[] = [];
let dbEnabled = false;
vi.mock("@/lib/db", () => ({
  getSql: () =>
    dbEnabled
      ? (strings: TemplateStringsArray, ...values: unknown[]) => {
          queries.push({ text: strings.join("?"), values });
          return Promise.resolve(strings.join("").includes("insert into consultas") ? [{ id: 42 }] : []);
        }
      : null,
}));

const { deliverConsulta } = await import("@/lib/inquiry-delivery");

const consulta = { kind: "pasos" as const, area: "derecho-laboral", areaName: "Derecho laboral", urgency: "En las próximas semanas", answers: [{ question: "¿Lado?", answer: "Empresa" }], name: "Persona Secreta", contact: "secreta@ejemplo.com", channel: "Correo", message: "Mensaje privado de prueba" };

let fetchMock: ReturnType<typeof vi.fn>;
beforeEach(() => {
  queries.length = 0;
  dbEnabled = false;
  for (const k of ["DATABASE_URL", "RESEND_API_KEY", "MAIL_FROM", "CONTACT_TO_EMAIL", "CONTACT_WEBHOOK_URL", "CONTACT_DEMO_MODE"]) vi.stubEnv(k, "");
  fetchMock = vi.fn(async () => new Response("{}", { status: 200 }));
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const bodies = () => fetchMock.mock.calls.map((c) => JSON.parse(String((c[1] as RequestInit).body)));

describe("entrega de consultas", () => {
  it("avisa al bufete y confirma a la persona por correo", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_prueba");
    vi.stubEnv("MAIL_FROM", "sitio@ejemplo.com");
    vi.stubEnv("CONTACT_TO_EMAIL", "bufete@ejemplo.com");
    const r = await deliverConsulta(consulta);
    expect(r).toMatchObject({ ok: true, delivered: ["correo"] });
    const [firm, person] = bodies();
    expect(firm.to).toEqual(["bufete@ejemplo.com"]);
    expect(firm.reply_to).toBe("secreta@ejemplo.com");
    expect(firm.text).toContain("Mensaje privado de prueba");
    expect(person.to).toEqual(["secreta@ejemplo.com"]);
    expect(person.text).not.toContain("Mensaje privado de prueba");
  });

  it("no envía confirmación si el contacto es un teléfono", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_prueba");
    vi.stubEnv("MAIL_FROM", "sitio@ejemplo.com");
    vi.stubEnv("CONTACT_TO_EMAIL", "bufete@ejemplo.com");
    await deliverConsulta({ ...consulta, contact: "+506 8888-0000", channel: "WhatsApp" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("guarda en la base de datos con fecha de borrado", async () => {
    dbEnabled = true;
    const r = await deliverConsulta(consulta);
    expect(r).toMatchObject({ ok: true, id: "42", delivered: ["base_de_datos"] });
    expect(queries[0].text).toContain("insert into consultas");
    const purgeAfter = new Date(String(queries[0].values.at(-1)));
    expect(purgeAfter.getTime()).toBeGreaterThan(Date.now() + 300 * 24 * 3600 * 1000);
  });

  it("si todos los canales fallan, avisa del error", async () => {
    vi.stubEnv("CONTACT_WEBHOOK_URL", "https://hooks.ejemplo.com/x");
    fetchMock.mockResolvedValueOnce(new Response("no", { status: 500 }));
    expect(await deliverConsulta(consulta)).toEqual({ ok: false, error: "delivery" });
  });

  it("sin canales: modo demo, desarrollo y producción", async () => {
    vi.stubEnv("CONTACT_DEMO_MODE", "true");
    expect(await deliverConsulta(consulta)).toMatchObject({ ok: true, demo: true });
    vi.stubEnv("CONTACT_DEMO_MODE", "false");
    vi.stubEnv("NODE_ENV", "production");
    expect(await deliverConsulta(consulta)).toEqual({ ok: false, error: "not_configured" });
  });

  it("los registros nunca incluyen datos personales", async () => {
    const logs: string[] = [];
    vi.spyOn(console, "error").mockImplementation((...a) => void logs.push(a.map(String).join(" ")));
    vi.spyOn(console, "info").mockImplementation((...a) => void logs.push(JSON.stringify(a)));
    vi.stubEnv("CONTACT_WEBHOOK_URL", "https://hooks.ejemplo.com/x");
    fetchMock.mockRejectedValue(new TypeError("fallo de red"));
    await deliverConsulta(consulta);
    vi.stubEnv("CONTACT_WEBHOOK_URL", "");
    await deliverConsulta(consulta);
    expect(logs.length).toBeGreaterThan(0);
    for (const l of logs) for (const secret of ["Persona Secreta", "secreta@ejemplo.com", "Mensaje privado"]) expect(l).not.toContain(secret);
  });
});
