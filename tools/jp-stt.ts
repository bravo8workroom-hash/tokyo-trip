// 도쿄여행 일본어 받아쓰기 — 수파베이스 Edge Function `jp-stt` (결정 D-09, 2026-12-01)
// 브라우저 음성 인식이 안 되는 폰에서 녹음(wav)을 받아 제미나이 API로 일본어 받아쓰기 → {text}
// 키는 대시보드 Edge Functions → Secrets 의 GEMINI_API_KEY (코드·페이지에 없음)
// 배포: 대시보드 편집기에 이 파일 그대로 붙여넣기 · 「Verify JWT」 끔(페이지는 로그인 없음)
const ALLOW = [/^https:\/\/bravo8workroom-hash\.github\.io$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];
const MAX_B64 = 700_000; // 약 500KB = 16kHz 모노 wav 15초
const MODELS = [Deno.env.get("GEMINI_MODEL"), "gemini-2.5-flash", "gemini-flash-latest", "gemini-2.0-flash"].filter(Boolean) as string[];
const ASK = "이 오디오는 일본어를 배우는 한국 사람이 일본어로 말한 짧은 한 문장입니다. 들린 그대로 일본어로 받아써 주세요. 고치거나 설명하지 말고 받아쓴 글자만. 아무 말도 안 들리면 빈 칸으로.";

function cors(origin: string | null) {
  const ok = origin && ALLOW.some((r) => r.test(origin));
  return {
    "Access-Control-Allow-Origin": ok ? origin! : "https://bravo8workroom-hash.github.io",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Vary": "Origin",
  };
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  const h = { ...cors(origin), "Content-Type": "application/json" };
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: h });
  if (req.method !== "POST") return out({ error: "POST only" }, 405);
  if (!origin || !ALLOW.some((r) => r.test(origin))) return out({ error: "origin" }, 403);
  const key = Deno.env.get("GEMINI_API_KEY") || Deno.env.get("일본어공부"); // 사장님이 「일본어공부」 이름으로 저장(12-01)
  if (!key) return out({ error: "no-key" }, 503);
  let body: { audio?: string; mime?: string };
  try { body = await req.json(); } catch { return out({ error: "json" }, 400); }
  const audio = String(body.audio || ""), mime = String(body.mime || "audio/wav");
  if (!audio || audio.length > MAX_B64 || !/^audio\/(wav|x-wav|mp4|aac|mpeg|ogg|webm|flac)/.test(mime)) return out({ error: "audio" }, 400);
  const payload = {
    contents: [{ role: "user", parts: [{ text: ASK }, { inline_data: { mime_type: mime, data: audio } }] }],
    generationConfig: { temperature: 0, maxOutputTokens: 1024 } // 생각 토큰도 여기서 빠져서 넉넉히,
  };
  let last = "";
  for (const m of MODELS) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(payload),
    });
    if (r.status === 404) { last = m + " 404"; continue; }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return out({ error: "gemini " + r.status, detail: (j as any)?.error?.message?.slice(0, 200) }, 502);
    const text = ((j as any)?.candidates?.[0]?.content?.parts || []).map((p: any) => p.text || "").join("").trim()
      .replace(/^["「『]|["」』]$/g, "");
    return out({ text, model: m });
  }
  return out({ error: "model", detail: last }, 502);
});
