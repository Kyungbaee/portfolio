/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

const concepts = [
  {
    title: "숏폼 챌린지의 유행",
    desc: "15~59세 81.9%가 숏폼을 인지·68.9%가 시청. ‘내 춤이 얼마나 닮았나’를 궁금해합니다.",
  },
  {
    title: "동작 인식의 가능성",
    desc: "저스트 댄스·링피트처럼 동작 포착 기반 플레이가 성공한 것처럼, 새로운 입력 방식도 거부감 없이 즐길 수 있음을 확인",
  },
  {
    title: "즉각적인 점수 피드백",
    desc: "AI가 동작을 인식하고 기준 동작과의 유사도를 점수로 제공해 실시간으로 확인합니다.",
  },
];

const contributions = [
  {
    index: 1,
    title: "프레임 매칭·카메라 각도에 강건한 실시간 포즈 추정",
    problem:
      "초 단위 프레임 매칭으로는 1초 안에도 여러 동작이 섞이는 춤에서 작은 프레임 오차에도 큰 오류 발생, 카메라 각도 변화 시 일반화의 어려움",
    body: "MediaPipe로 랜드마크 추출 후 33개 중 14개 선별, 3D 좌표를 신체 각도 12개로 변환해 카메라 각도에 강건하게 구성. 길이 30 시퀀스로 30fps 영상에서 1초 1회 추론",
    spec: [
      { k: "포즈 추정", v: "MediaPipe · 33→14 landmark", note: "결측·이상치 완화" },
      { k: "특징", v: "3D 좌표 → 신체 각도 12개", note: "카메라 각도 robust" },
      { k: "시퀀스", v: "length 30 · 30fps", note: "1초 1회 추론" },
      { k: "성과", v: "추론 지연 1.5s → 0.8s · 정확도 +30%", note: "최적화 결과" },
    ],
    media: [
      { src: "/assets/synchroyou/frame-mismatch.gif", caption: "프레임이 어긋나면 같은 동작도 다르게 매칭되는 문제" },
      { src: "/assets/synchroyou/landmark.png", caption: "추출한 신체 랜드마크 — 각도 12개로 변환" },
    ],
  },
  {
    index: 2,
    title: "AI 백엔드 인터페이스 — 영상 입력에서 점수까지",
    problem: "모델을 서비스로 연결하기 위한, 영상 업로드·추론·점수 반환을 안정적으로 묶는 서버 인터페이스 필요",
    body: "FastAPI AI 서버를 AWS ECS 컨테이너로 배포, 프론트(Next.js)가 보낸 영상을 PyTorch 모델로 추론해 프레임별 점수·총점 반환. ECR·로드밸런서를 둔 VPC로 추론 서버 독립 운영",
    spec: [
      { k: "AI 서버", v: "FastAPI · PyTorch", note: "AWS ECS 컨테이너" },
      { k: "인프라", v: "VPC · ECR · Load Balancer", note: "추론 서버 독립 운영" },
      { k: "응답", v: "프레임별 점수 + 총점", note: "실시간 피드백" },
    ],
    media: [] as { src: string; caption: string }[],
  },
];

export default function SynchroyouDetail() {
  return (
    <div className="flex flex-col gap-7 md:gap-8">
      <section>
        <p className="text-left text-primary font-semibold text-sm md:text-base mb-1.5">
          SynchroYou · AI 댄스 싱크로율 측정
        </p>
        <p className="text-left text-2xl md:text-3xl font-bold leading-tight break-keep">내 춤의 싱크로율은?</p>
        <p className="mt-3 text-base md:text-lg text-foreground/70 break-keep leading-relaxed">
          영상 속 동작을 AI가 인식해 기준 안무와의 유사도를 실시간 점수로 보여주는 서비스입니다.
        </p>
        <p className="mt-1.5 text-sm text-foreground/50">Google ML Bootcamp 프로젝트(6인)</p>
      </section>

      <section>
        <h2 className="text-left text-xl md:text-3xl font-semibold mb-6">실제 동작과 점수</h2>
        <div className="grid md:grid-cols-[1.5fr_1fr] gap-4 md:gap-6 items-start">
          <figure>
            <div className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-foreground/10">
              <Image
                src="/assets/synchroyou/demo.png"
                alt="SynchroYou 실시간 점수 화면 — 포즈 스켈레톤과 유사도 점수"
                width={1832}
                height={1594}
                loading="lazy"
                className="w-full h-auto object-contain"
              />
            </div>
            <figcaption className="mt-2 text-xs md:text-sm text-foreground/50 text-center">
              사용자 영상의 포즈와 기준 안무를 비교해 실시간 점수를 산출합니다.
            </figcaption>
          </figure>
          <figure className="mx-auto w-40 md:w-full md:max-w-[200px]">
            <div className="overflow-hidden rounded-3xl bg-black shadow-lg ring-1 ring-foreground/10">
              <img
                src="/assets/synchroyou/overview.webp"
                alt="SynchroYou 숏폼 데모"
                loading="lazy"
                className="w-full h-auto"
              />
            </div>
            <figcaption className="mt-2 text-xs md:text-sm text-foreground/50 text-center">
              프로젝트 개요 숏폼
            </figcaption>
          </figure>
        </div>
      </section>

      <section>
        <h2 className="text-left text-xl md:text-3xl font-semibold mb-6">제작 이유</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {concepts.map(c => (
            <div key={c.title} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10">
              <p className="font-semibold mb-1.5">{c.title}</p>
              <p className="text-sm text-foreground/60 break-keep leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-left text-xl md:text-3xl font-semibold mb-2">서비스 아키텍처</h2>
        <p className="text-foreground/60 text-sm md:text-base mb-6 break-keep">
          Next.js 프론트엔드와 FastAPI·PyTorch 추론 서버를 AWS VPC 위에서 분리해 운영합니다.
        </p>
        <div className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-foreground/10 p-3 md:p-5">
          <Image
            src="/assets/synchroyou/architecture.png"
            alt="SynchroYou 서비스 아키텍처 — AWS ECS · FastAPI · PyTorch"
            width={2500}
            height={1117}
            loading="lazy"
            className="w-full h-auto object-contain"
          />
        </div>
      </section>

      <section>
        <div className="rounded-3xl bg-foreground/[0.03] p-6 md:p-8 ring-1 ring-foreground/10">
          <p className="text-lg md:text-xl font-bold">김경배 — 실시간 포즈 추정 최적화 · AI 백엔드 인터페이스</p>
          <p className="mt-1 text-sm text-foreground/60">
            영상 입력을 점수로 잇는 추론 파이프라인과 서버 인터페이스를 맡았습니다.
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

              {c.media.length > 0 && (
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {c.media.map(m => (
                    <figure
                      key={m.src}
                      className="overflow-hidden rounded-xl bg-foreground/[0.03] ring-1 ring-foreground/10"
                    >
                      <img src={m.src} alt={m.caption} loading="lazy" className="w-full h-auto object-contain" />
                      <figcaption className="px-3 py-2 text-xs text-foreground/55 break-keep">{m.caption}</figcaption>
                    </figure>
                  ))}
                </div>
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
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
