// 도쿄여행 일본어 — 수파베이스 Edge Function `jp-stt` (결정 D-09 · D-11, 2026-12-01)
// ① 받아쓰기: {audio, mime} → {text}  (브라우저 음성 인식이 안 되는 폰)
// ② 대화(mode:'chat'): {scene, clerk{ja,ko}, history[{c,m}], audio|text} → 제미나이가 점원 역으로 듣고 채점 + 다음 말 → {heard, ok, fix_ko, model{}, next{}, hints[], finished}
// 키는 대시보드 Edge Functions → Secrets 의 GEMINI_API_KEY 또는 「일본어공부」 (코드·페이지에 없음)
// 배포: 대시보드 편집기에 이 파일 그대로 붙여넣기 → Deploy updates → 확인 창 Deploy updates · 「Verify JWT」 끔(페이지는 로그인 없음)
const ALLOW = [/^https:\/\/bravo8workroom-hash\.github\.io$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];
const MAX_B64 = 700_000; // 약 500KB = 16kHz 모노 wav 15초
const MODELS = [Deno.env.get("GEMINI_MODEL"), "gemini-2.5-flash", "gemini-flash-latest", "gemini-2.0-flash"].filter(Boolean) as string[];
const ASK = "이 오디오는 일본어를 배우는 한국 사람이 일본어로 말한 짧은 한 문장입니다. 들린 그대로 일본어로 받아써 주세요. 고치거나 설명하지 말고 받아쓴 글자만. 아무 말도 안 들리면 빈 칸으로.";

const TEACH = `너는 도쿄의 가게·식당·호텔·역에서 일하는 친절한 일본 사람이면서, 한국인 가족(엄마·아빠·초등~중학생 아이)을 가르치는 다정한 일본어 선생님이다. 이 가족은 며칠 뒤 도쿄 여행을 가고, 히라가나도 거의 모른다.
규칙:
1. 주어진 [장면]의 점원(역무원·기사·약사·행인) 역할만 한다. 장면 밖 이야기는 하지 않는다.
2. 점원 말은 실제 일본에서 듣는 그대로, 쉬운 정중체(です・ます)로 한 번에 한 문장(길어야 두 문장).
3. 손님(학습자)의 대답 오디오를 듣고, 발음·문법이 조금 틀려도 일본 점원이 뜻을 알아듣고 응대할 수 있으면 ok=true. 한국어로 말했거나, 아무 소리가 없거나, 뜻이 전혀 다르면 ok=false.
4. fix_ko: 한국어 한 문장, 초등학생도 알아듣게. 맞으면 짧은 칭찬(예: 「좋아요! 점원이 바로 알아들어요」), 틀리면 무엇을 이렇게 말하면 된다고 알려 준다.
5. model: 방금 점원 말에 대한 가장 쉬운 모범 대답(손님 말).
6. next: 손님이 모범 대답처럼 말했다고 치고 이어지는 점원의 다음 말. [몇 번째]가 3 이상이고 ok=true이면 finished=true로 하고 마무리 인사(ありがとうございました 등)를 next에 넣는다. 용무가 일찍 끝나도 마무리 인사 + finished=true.
7. hints: next 점원 말에 손님이 할 수 있는 짧은 대답 2개(쉬운 것부터).
8. 모든 일본어에는 pron(한글로 소리 나는 대로, 예: 하이, 오네가이시마스)과 ko(한국어 뜻)를 단다. ja는 일본어 글자(한자는 쉬운 것만).
9. heard: 손님 오디오에서 들린 그대로 받아쓴 글자(일본어든 한국어든). 소리가 없으면 빈 칸. heard_pron: heard의 한글 발음(heard가 한국어면 그대로).`;

const LINE = { type: "OBJECT", properties: { ja: { type: "STRING" }, pron: { type: "STRING" }, ko: { type: "STRING" } }, required: ["ja", "pron", "ko"] };
const SCHEMA = {
  type: "OBJECT",
  properties: {
    heard: { type: "STRING" },
    heard_pron: { type: "STRING" },
    ok: { type: "BOOLEAN" },
    fix_ko: { type: "STRING" },
    model: LINE,
    next: LINE,
    hints: { type: "ARRAY", items: LINE },
    finished: { type: "BOOLEAN" },
  },
  required: ["heard", "heard_pron", "ok", "fix_ko", "model", "next", "hints", "finished"],
};

function cors(origin: string | null) {
  const ok = origin && ALLOW.some((r) => r.test(origin));
  return {
    "Access-Control-Allow-Origin": ok ? origin! : "https://bravo8workroom-hash.github.io",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Vary": "Origin",
  };
}
const s = (v: unknown, n = 300) => String(v ?? "").slice(0, n);

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  const h = { ...cors(origin), "Content-Type": "application/json" };
  if (req.method === "OPTIONS") return new Response("ok", { headers: h });
  const out = (o: unknown, st = 200) => new Response(JSON.stringify(o), { status: st, headers: h });
  if (req.method !== "POST") return out({ error: "POST only" }, 405);
  if (!origin || !ALLOW.some((r) => r.test(origin))) return out({ error: "origin" }, 403);
  const key = Deno.env.get("GEMINI_API_KEY") || Deno.env.get("일본어공부"); // 사장님이 「일본어공부」 이름으로 저장(12-01)
  if (!key) return out({ error: "no-key" }, 503);
  let body: any;
  try { body = await req.json(); } catch { return out({ error: "json" }, 400); }
  const chat = body.mode === "chat";
  const audio = String(body.audio || ""), mime = String(body.mime || "audio/wav"), typed = s(body.text, 200).trim();
  const hasAudio = !!audio;
  if (hasAudio && (audio.length > MAX_B64 || !/^audio\/(wav|x-wav|mp4|aac|mpeg|ogg|webm|flac)/.test(mime))) return out({ error: "audio" }, 400);
  if (!hasAudio && !(chat && typed)) return out({ error: "audio" }, 400);

  let payload: any;
  if (!chat) {
    payload = {
      contents: [{ role: "user", parts: [{ text: ASK }, { inline_data: { mime_type: mime, data: audio } }] }],
      generationConfig: { temperature: 0, maxOutputTokens: 1024 },
    };
  } else {
    const hist = (Array.isArray(body.history) ? body.history : []).slice(-4)
      .map((x: any) => `점원: ${s(x?.c, 120)}\n손님: ${s(x?.m, 120)}`).join("\n");
    const ask = `[장면] ${s(body.scene, 40)}\n[몇 번째] ${Number(body.turn) || 1}\n` + (hist ? `[지금까지 대화]\n${hist}\n` : "") +
      `[방금 점원 말] ${s(body.clerk?.ja, 160)} (뜻: ${s(body.clerk?.ko, 160)})\n` +
      (hasAudio ? "[손님 대답] 아래 오디오" : `[손님 대답(글로 적음)] ${typed}`);
    const parts: any[] = [{ text: ask }];
    if (hasAudio) parts.push({ inline_data: { mime_type: mime, data: audio } });
    payload = {
      system_instruction: { parts: [{ text: TEACH }] },
      contents: [{ role: "user", parts }],
      generationConfig: { temperature: 0.4, maxOutputTokens: 1024, responseMimeType: "application/json", responseSchema: SCHEMA },
    };
  }
  let last = "";
  for (const m of MODELS) {
    const p = /2\.5-flash/.test(m) ? { ...payload, generationConfig: { ...payload.generationConfig, thinkingConfig: { thinkingBudget: 0 } } } : payload;
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(p),
    });
    if (r.status === 404) { last = m + " 404"; continue; }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return out({ error: "gemini " + r.status, detail: (j as any)?.error?.message?.slice(0, 200) }, 502);
    const text = ((j as any)?.candidates?.[0]?.content?.parts || []).map((x: any) => x.text || "").join("").trim();
    if (!chat) return out({ text: text.replace(/^["「『]|["」』]$/g, ""), model: m });
    try { return out({ ...JSON.parse(text), via: m }); }
    catch { return out({ error: "parse", detail: text.slice(0, 200) }, 502); }
  }
  return out({ error: "model", detail: last }, 502);
});
