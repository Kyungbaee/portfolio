/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

const demoFlow = [
  {
    src: "/assets/zerojuice/flow-ipcha.gif",
    title: "① 입차 요청",
    desc: "차에서 내려 모바일 앱으로 입차 버튼만 누릅니다.",
  },
  {
    src: "/assets/zerojuice/flow-parking.gif",
    title: "② 자율 주차",
    desc: "배정받은 칸으로 차량이 스스로 이동·주차합니다.",
  },
  { src: "/assets/zerojuice/flow-done.gif", title: "③ 주차 완료", desc: "완료 알림까지 — 자리를 직접 찾지 않습니다." },
];

const contributions = [
  {
    index: 1,
    title: "차량·임베디드와 통신하는 백엔드 — MQTT 제어 + REST",
    problem:
      "자율주행 차량·RFID·AI·카메라 같은 현장 장치와 앱·관제 클라이언트의 유기적 연결 필요. 무거운 제어 명령과 일반 요청을 같은 채널로 다룰 경우, 장치 폭주 시 일반 API까지 영향을 미치는 문제 발생",
    body: "주차·차량·결제·사용자 도메인을 JPA로 설계, 관리/입출차 요청은 REST·차량 제어 명령은 MQTT Broker로 분리해 장치와 통신. 세션·캐시는 Redis, 알림은 FCM으로 처리",
    spec: [
      { k: "스택", v: "Java 21 · Spring Boot 3.5.9 · MySQL", note: "Spring Data JPA" },
      { k: "장치 통신", v: "MQTT Broker", note: "차량 제어 명령" },
      { k: "캐시·알림", v: "Redis · Firebase FCM", note: "세션/캐시 · 푸시" },
    ],
    tradeoff: {
      title: "제어 명령은 MQTT, 일반 요청은 REST",
      decision: "차량 제어는 경량 pub/sub(MQTT), 클라이언트 요청은 HTTPS/REST로 분리",
      rationale: "저지연·다대다 장치 통신엔 MQTT, 인증·CRUD엔 REST가 적합",
      effect: "단일 채널 대비 장치 트래픽 폭주에도 일반 API가 영향받지 않는 안정적·저지연 통신 확보",
    },
  },
  {
    index: 2,
    title: "실시간 좌표 동기화 · 네트워크 패킷 최적화",
    problem: "초당 10회 이상 발생하는 고빈도 좌표 데이터의 누적 지연(1.5초 이상)과 정합성 오류 발생",
    body: "JSON을 경량 바이너리 프로토콜로 전환해 페이로드 60% 절감(30~40byte→12byte), 임베디드 보드와 서버 간 바이트 오더 불일치를 ByteBuffer로 처리. 이를 통해 평균 응답 지연을 500ms → 70ms 미만으로 85% 단축",
    spec: [
      { k: "페이로드", v: "30~40byte → 12byte", note: "60% 절감" },
      { k: "바이트 오더", v: "ByteBuffer 처리", note: "임베디드·서버 불일치 해결" },
      { k: "응답 지연", v: "500ms → 70ms 미만", note: "85% 단축" },
    ],
  },
  {
    index: 3,
    title: "끊김 없는 실시간 인증과 상태 동기화",
    problem: "안전한 인증과, 반복되는 새로고침으로 인한 상태 동기화 끊김 문제 발생",
    body: "Spring Security + JWT로 앱 사용자·관리자 권한 분리, 입차 후 주차 좌표·상태를 SSE로 클라이언트에 실시간 push. 연결을 한 번만 열어 완료 알림까지 수신",
    spec: [
      { k: "인증", v: "Spring Security + JWT", note: "사용자/관리자 분리" },
      { k: "실시간", v: "SSE 단방향 push", note: "좌표·상태 동기화" },
      { k: "문서", v: "SpringDoc OpenAPI", note: "API 계약 공유" },
    ],
  },
  {
    index: 4,
    title: "모바일 앱 — 입·출차 플로우와 결제 연계",
    problem: "앱에서의 입·출차 요청, 실시간 진행 확인, 결제까지 매끄러운 연결 필요",
    body: "React Native(Expo)로 입·출차 요청·진행 화면 구현, react-native-sse로 좌표·상태 실시간 추적. 카카오 로그인, iamport 결제 → 출차 연계, FCM 푸시 연동",
    spec: [
      { k: "앱", v: "React Native 0.81 · Expo SDK 54", note: "TypeScript" },
      { k: "실시간", v: "react-native-sse", note: "좌표·상태 추적" },
      { k: "인증·결제", v: "Kakao Login · iamport", note: "결제 후 출차 연계" },
    ],
  },
];

export default function ZerojuiceDetail() {
  return (
    <div className="flex flex-col gap-7 md:gap-8">
      <section>
        <p className="text-left text-primary font-semibold text-sm md:text-base mb-1.5">
          zerojuice · 자율주행 주차 관제 시스템
        </p>
        <p className="text-left text-2xl md:text-3xl font-bold leading-tight break-keep">주차 스트레스를 ZERO로</p>
        <p className="mt-3 text-base md:text-lg text-foreground/70 break-keep leading-relaxed">
          입차부터 출차까지 전 과정을 자동으로 잇는 자율주행 주차 관제 시스템입니다.
        </p>
        <p className="mt-1.5 text-sm text-foreground/50">SSAFY 14기 공통 프로젝트(5인)</p>
      </section>

      <section>
        <h2 className="text-left text-xl md:text-3xl font-semibold mb-6">버튼 한 번, 자리를 찾지 않는 주차</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
          {demoFlow.map(f => (
            <figure key={f.src} className="flex flex-col">
              <div className="overflow-hidden rounded-2xl bg-black shadow-md ring-1 ring-foreground/10">
                <img src={f.src} alt={f.title} loading="lazy" className="w-full h-auto object-cover" />
              </div>
              <figcaption className="mt-3">
                <p className="font-semibold text-sm md:text-base">{f.title}</p>
                <p className="mt-0.5 text-xs md:text-sm text-foreground/60 break-keep">{f.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-left text-xl md:text-3xl font-semibold mb-2">하나의 통합 시스템</h2>
        <p className="text-foreground/60 text-sm md:text-base mb-6 break-keep">
          현장 장치(자율주행 차량·RFID·AI·카메라)부터 저장소·메시징·클라이언트까지 — 모든 기능을 백엔드 서버가 REST와
          MQTT 통신으로 나눠 연결
        </p>
        <figure className="rounded-2xl bg-white shadow-md ring-1 ring-foreground/10 p-3 md:p-5">
          <Image
            src="/assets/zerojuice/architecture-annotated.png"
            alt="zerojuice 시스템 아키텍처 — 빨간 영역이 김경배 담당(백엔드·저장소·메시징·모바일 앱)"
            width={1521}
            height={982}
            loading="lazy"
            className="w-full h-auto object-contain"
          />
          <figcaption className="mt-3 flex items-center gap-2 text-xs md:text-sm text-foreground/60 break-keep">
            <span className="inline-block w-3.5 h-3.5 rounded-sm border-2 border-[#E4002B] flex-shrink-0" />
            빨간 영역이 제가 담당한 부분 — 백엔드(Spring Boot·인증·비즈니스 로직), 저장소·메시징(MQTT·FCM), 모바일 앱
          </figcaption>
        </figure>
      </section>

      <section>
        <div className="rounded-3xl bg-foreground/[0.03] p-6 md:p-8 ring-1 ring-foreground/10">
          <p className="text-lg md:text-xl font-bold">김경배 — 백엔드 · 모바일 앱</p>
          <p className="mt-1 text-sm text-foreground/60">
            장치·앱·관제를 잇는 Spring Boot 백엔드와 React Native 앱을 맡았습니다.
          </p>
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
                    <dt className="text-primary font-semibold">효과</dt>
                    <dd className="text-foreground/80 font-medium">{c.tradeoff.effect}</dd>
                  </dl>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-left text-xl md:text-3xl font-semibold mb-2">관제 시스템</h2>
        <p className="text-foreground/60 text-sm md:text-base mb-6 break-keep">
          백엔드가 공급하는 실시간 데이터를 관제 화면에서 확인합니다 — CCTV 슬롯 인식, 구역별 점유, 입출차 기록.
        </p>
        <div className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-foreground/10">
          <Image
            src="/assets/zerojuice/dashboard.png"
            alt="zerojuice 관제 대시보드 — 실시간 CCTV 모니터"
            width={2869}
            height={1582}
            loading="lazy"
            className="w-full h-auto object-contain"
          />
        </div>
      </section>
    </div>
  );
}
