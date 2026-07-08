/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

const flow = [
  {
    img: "/assets/sticker/camera.jpg",
    title: "찍으면 옷장에 쏙",
    desc: "촬영·선택하면 S3 Presigned URL로 직접 업로드. 배경 제거(rembg)·메타데이터 등록까지 자동 처리됩니다.",
  },
  {
    img: "/assets/sticker/wardrobe.jpg",
    title: "내 옷이 모델이 된다",
    desc: "Meshy AI가 의류를 2D 모델로 변환하고 SSE로 완료를 실시간 수신. 카테고리·색상·시즌·무드로 정리됩니다.",
  },
  {
    img: "/assets/sticker/recommend.jpg",
    title: "오늘 뭐 입지, 끝",
    desc: "룰 베이스로 1차 조합을 추린 뒤 FashionCLIP 임베딩 유사도로 2차 선별. SQS 비동기 파이프라인으로 매일의 코디를 제안",
  },
  {
    img: "/assets/sticker/voice.jpg",
    title: "자연어 입력으로 코디 수정",
    desc: "일정·상황을 음성(STT)·자연어로 입력하면 AI가 코디를 재보정하고 필요한 준비물과 팁까지 반환",
  },
  {
    img: "/assets/sticker/codimaker.jpg",
    title: "직접 조합하는 재미",
    desc: "옷장 아이템을 드래그앤드롭으로 배치해 나만의 코디 완성.",
  },
  {
    img: "/assets/sticker/saved.jpg",
    title: "좋았던 코디는 보관",
    desc: "마음에 든 코디는 코디셋으로 저장. 추천 완료 시 FCM 푸시로 받아봅니다.",
  },
];

type Contribution = {
  index: number;
  title: string;
  problem: string;
  body: string;
  spec: { k: string; v: string; note: string }[];
  tradeoff?: { title: string; decision: string; rationale: string; dropped: string };
  note?: string;
  video?: { src: string; caption: string };
};

const contributions: Contribution[] = [
  {
    index: 1,
    title: "변환 완료를 묻지 않고 받는 실시간 수신",
    problem:
      "Meshy의 2D 모델화는 수십 초 소요. 앱의 반복 폴링(‘다 됐나?’)으로 인한 자원 낭비와, 사용자의 무한정 대기 문제 발생",
    body: "변환 요청 직후 SSE로 연결을 한 번 열어 완료 이벤트를 push 수신. 서버는 백그라운드 가상 스레드가 Meshy 완료 스트림을 지켜보다 후처리·S3 업로드 후 결과 push. 프론트(react-native-sse)·서버(SseEmitter) 양쪽 직접 구현",
    spec: [
      { k: "클라이언트 구독", v: "GET /wardrobe/sse/{taskId}", note: "react-native-sse" },
      { k: "이벤트", v: "completed {imageKey} / error {reason}", note: "SSE 타임아웃 3분" },
      { k: "서버 처리", v: "가상 스레드가 Meshy 스트림 소비", note: "다운로드 → OpenCV → S3 → push" },
    ],
    tradeoff: {
      title: "완료 통지에 WebSocket이 아닌 SSE",
      decision: "서버→클라이언트 단방향 Server-Sent Events",
      rationale: "알림은 단방향이라 양방향 채널이 불필요, HTTP 기반이라 인프라가 단순",
      dropped: "WebSocket(불필요한 양방향), 폴링(질의 낭비)",
    },
    note: "구독·완료 레이스(알려진 한계): 생성이 구독보다 먼저 끝나면 클라이언트가 타임아웃(3분)까지 대기할 수 있어, 결과 캐시·재전송으로 보완 여지가 있습니다.",
  },
  {
    index: 2,
    title: "끊김 없이 끌고 키우는 코디 메이커",
    problem: "프레임 저하로 인한 조작감·사용자 경험 저하 문제 발생",
    body: "그리드에서 캔버스로 끌어오는 드래그와, 캔버스 내 옮기고(Pan)·키우고(Pinch)·고르는(Tap) 멀티터치를 분리 구현. 위치·스케일 갱신은 reanimated로 처리해 JS 스레드 부하 없이 부드럽게 반영",
    spec: [
      { k: "제스처", v: "Simultaneous(Exclusive(Pan,Tap),Pinch)", note: "gesture-handler" },
      { k: "스케일 클램프", v: "0.5 ~ 2.0배", note: "핀치 한계" },
      { k: "그리드 드래그", v: "PanResponder 8px 임계값", note: "오작동 방지" },
    ],
    video: { src: "/assets/sticker/codimaker.mp4", caption: "옷장에서 끌어와 배치·확대하는 코디 메이커" },
  },
  {
    index: 3,
    title: "“스티커야” — 음성으로 거는 상황 보정",
    problem: "사용자 편의·개인화를 위한, 자연어 처리 기반 코디 보정 연결 필요",
    body: "호출어 “스티커야” 감지 시 비연속 모드로 전환, STT 모델로 자연어를 텍스트 변환 후 상황 보정 엔드포인트로 전달 → AI가 코디·준비물 팁 반환. 클라이언트 훅과 서버 엔드포인트 구현",
    spec: [
      { k: "STT", v: "expo-speech-recognition", note: "연속 감지 → 비연속 명령" },
      { k: "호출어 · 캡처", v: "“스티커야” · 10초", note: "상시 녹음 방지" },
      { k: "전송", v: "상황 보정 엔드포인트", note: "팁·준비물 응답" },
    ],
    video: { src: "/assets/sticker/voice.mp4", caption: "“스티커야” 음성으로 거는 상황 보정" },
  },
  {
    index: 4,
    title: "옷장 스크롤을 가볍게 — 이미지 캐싱·프리페치",
    problem: "이미지가 많은 옷장에서 매번 원격 로드 시 스크롤 지연·깜빡임 문제 발생",
    body: "이미지를 메모리·디스크 2단 캐시로 재사용, 홈 진입 시 옷장 데이터를 백그라운드에서 프리페치. 중복 요청은 진행 중 프로미스로 한 번만 나가도록 묶음",
    spec: [
      { k: "이미지 캐시", v: "expo-image · memory-disk", note: "2단 캐시" },
      { k: "프리페치", v: "홈 진입 시 백그라운드 로드", note: "프로미스 dedup" },
    ],
  },
];

export default function StickerDetail() {
  return (
    <div className="flex flex-col gap-7 md:gap-8">
      <section>
        <p className="text-left text-primary font-semibold text-sm md:text-base mb-1.5">
          STICKER · AI 패션 코디 추천 서비스
        </p>
        <p className="text-left text-2xl md:text-3xl font-bold leading-tight break-keep">
          입을 옷이 없는 게 아니라, 고를 시간이 없다
        </p>
        <p className="mt-3 text-base md:text-lg text-foreground/70 break-keep leading-relaxed">
          옷장 의류를 AI로 2D 모델화하고, 날씨·일정·무드 기반으로 오늘의 코디를 추천하는 패션 매칭 서비스입니다.
        </p>
        <p className="mt-1.5 text-sm text-foreground/50">SSAFY 14기 자율 프로젝트(6인)</p>
      </section>

      <section>
        <h2 className="text-left text-xl md:text-3xl font-semibold mb-2">옷장에서 코디까지, 하나의 흐름으로</h2>
        <p className="text-foreground/50 text-sm md:text-base mb-6">촬영 → 모델화 → 추천 → 보정 → 저장</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {flow.map(({ img, title, desc }) => (
            <div key={img} className="flex flex-col">
              <div className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-foreground/10">
                <Image
                  src={img}
                  alt={title}
                  width={620}
                  height={1343}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="mt-3 font-semibold text-sm md:text-base">{title}</p>
              <p className="mt-1 text-xs md:text-sm text-foreground/60 break-keep leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-left text-xl md:text-3xl font-semibold mb-2">세 개의 서버, 하나의 시스템</h2>
        <p className="text-foreground/70 break-keep leading-relaxed text-sm md:text-base">
          추천 요청은 Spring Boot를 거쳐 SQS 큐에 적재, FastAPI AI 서버가 비동기로 소비·처리. 비동기 처리로 사용자에겐
          빠른 응답을 제공하고, AI 서버와 큐를 분리해 AI 서버 장애 시에도 작업 유실 없이 재처리 가능
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {["React Native · Expo", "Spring Boot · PostgreSQL", "FastAPI · FashionCLIP", "AWS · Docker · GitLab CI"].map(
            t => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold bg-foreground/[0.06] text-foreground/70"
              >
                {t}
              </span>
            ),
          )}
        </div>
      </section>

      <section>
        <div className="rounded-3xl bg-foreground/[0.03] p-6 md:p-8 ring-1 ring-foreground/10">
          <p className="text-lg md:text-xl font-bold">김경배 — Frontend 리드 · Meshy/SSE 풀스택</p>
          <p className="mt-1 text-sm text-foreground/60">옷장의 핵심 화면과 인터랙션을 총괄했습니다.</p>
        </div>

        <div className="mt-5 flex flex-col gap-5">
          {contributions.map(c => (
            <article key={c.index} className="rounded-2xl bg-white p-5 md:p-7 shadow-sm ring-1 ring-foreground/10">
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center">
                  {c.index}
                </span>
                <h3 className="text-base md:text-xl font-semibold break-keep">{c.title}</h3>
              </div>

              <div className="mt-4 rounded-xl bg-foreground/[0.04] border-l-4 border-primary/60 p-4">
                <p className="text-xs font-bold text-primary mb-1">풀어야 했던 문제</p>
                <p className="text-sm md:text-base font-medium text-foreground/80 break-keep">{c.problem}</p>
              </div>

              <p className="mt-4 text-sm md:text-base text-foreground/75 break-keep leading-relaxed">{c.body}</p>

              {c.video && (
                <figure className="mt-5 mx-auto w-48 md:w-60 overflow-hidden rounded-3xl bg-black shadow-md ring-1 ring-foreground/10">
                  <video src={c.video.src} className="w-full h-auto" autoPlay loop muted playsInline preload="none" />
                  <figcaption className="bg-white px-3 py-2 text-xs text-foreground/55 text-center break-keep">
                    {c.video.caption}
                  </figcaption>
                </figure>
              )}

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="text-foreground/50">
                      <th className="py-2 pr-3 font-semibold border-b border-foreground/10">항목</th>
                      <th className="py-2 pr-3 font-semibold border-b border-foreground/10">값</th>
                      <th className="py-2 font-semibold border-b border-foreground/10">비고</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.spec.map(s => (
                      <tr key={s.k} className="align-top">
                        <td className="py-2 pr-3 text-foreground/60 whitespace-nowrap border-b border-foreground/5">
                          {s.k}
                        </td>
                        <td className="py-2 pr-3 font-semibold text-primary border-b border-foreground/5">{s.v}</td>
                        <td className="py-2 text-foreground/60 border-b border-foreground/5">{s.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {c.tradeoff && (
                <div className="mt-5 rounded-xl border border-foreground/10 p-4">
                  <p className="text-sm font-bold mb-2">설계 트레이드오프 · {c.tradeoff.title}</p>
                  <dl className="grid grid-cols-[64px_1fr] gap-y-1.5 gap-x-3 text-xs md:text-sm">
                    <dt className="text-foreground/50 font-semibold">결정</dt>
                    <dd className="text-foreground/80">{c.tradeoff.decision}</dd>
                    <dt className="text-foreground/50 font-semibold">근거</dt>
                    <dd className="text-foreground/80">{c.tradeoff.rationale}</dd>
                    <dt className="text-foreground/50 font-semibold">버린 대안</dt>
                    <dd className="text-foreground/60">{c.tradeoff.dropped}</dd>
                  </dl>
                </div>
              )}

              {c.note && (
                <p className="mt-4 text-xs md:text-sm text-foreground/55 break-keep">
                  <span className="font-bold text-foreground/70">⚠ 실패·엣지 처리 — </span>
                  {c.note}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
