import cn from "classnames";
import parse from "html-react-parser";
import Image from "next/image";
import Link from "next/link";

import prisma from "@/lib/prisma";
import { getSkills } from "@/utils/api";
import { parsePrismaJSON } from "@/utils/parsePrisma";

import LiveDemoEmbed from "./LiveDemoEmbed";
import StickerDetail from "./details/StickerDetail";
import SynchroyouDetail from "./details/SynchroyouDetail";
import ZerojuiceDetail from "./details/ZerojuiceDetail";
import { getProjectLogo } from "./logos";
import SkillItem from "../skill/SkillItem";

interface ProjectModalProps {
  id: number;
}

// 전용 상세 콘텐츠가 있는 프로젝트는 모달 안에서 바로 보여준다 (별도 페이지로 한 번 더 이동하지 않도록)
const RICH_DETAIL: Record<number, () => JSX.Element> = {
  1: ZerojuiceDetail,
  3: SynchroyouDetail,
  6: StickerDetail,
};

interface ProjectLink {
  href: string;
  label: string;
  isLiveDemo?: boolean;
}

async function getProjectById(id: number) {
  const responseProject = await prisma.project.findUniqueOrThrow({ where: { id } });
  const responseItems = await prisma.projectItem.findMany({ where: { projectId: id }, orderBy: { row_number: "asc" } });

  const { links, skill_ids, ...res } = responseProject;
  const responseSkills = await getSkills(skill_ids);

  return {
    ...res,
    links: links.map(link => parsePrismaJSON<ProjectLink>(link)),
    items: responseItems,
    skills: responseSkills,
  };
}

export default async function ProjectModal({ id }: ProjectModalProps) {
  // 전용 상세 콘텐츠가 있으면 표준 템플릿 아래에 이어 붙인다
  const Detail = RICH_DETAIL[id];

  const { title, sub_title, member, period, skills, links, items } = await getProjectById(id);

  const liveDemoLink = links.find(link => link.isLiveDemo);
  const otherLinks = links.filter(link => !link.isLiveDemo);

  const skillsElement = (
    <ul className="p-0 flex gap-2 list-none flex-wrap">
      {skills.map(({ id, item, blobUrl }) => (
        <li key={`project-info-skill-${id}`} className="indent-0">
          <SkillItem size="xs" label={item} imageUrl={blobUrl} />
        </li>
      ))}
    </ul>
  );

  const linksElement = (
    <div className="flex gap-2 flex-wrap items-center">
      {liveDemoLink && (
        <Link
          href={liveDemoLink.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30 transition-colors no-underline"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
          {liveDemoLink.label}
        </Link>
      )}
      {otherLinks.map(({ href, label }) => {
        const isInternal = href.startsWith("/");
        return (
          <Link
            key={`link-${label}`}
            href={href}
            {...(isInternal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );

  return (
    <>
      <div id="project-modal-header" className="flex flex-col gap-3 md:gap-6">
        <div className="relative w-12 md:w-14 h-12 md:h-14 rounded-2xl bg-white ring-1 ring-foreground/10 shadow-sm overflow-hidden flex items-center justify-center p-1.5">
          <Image
            className="w-full h-full object-contain"
            src={getProjectLogo(id)}
            width={56}
            height={56}
            alt="프로젝트 로고"
          />
        </div>

        <p className="text-xl md:text-2xl font-semibold leading-normal break-keep mb-4">{parse(title)}</p>

        <div className="flex gap-6 flex-wrap">
          {[
            { title: "프로젝트 설명", content: parse(sub_title), isFull: true },
            {
              title: "기술 스택",
              content: skillsElement,
              isFull: true,
            },
            { title: "참여인원", content: member },
            { title: "기간", content: period },
            ...(links.length ? [{ title: "관련 링크", content: linksElement, isFull: true }] : []),
          ].map(({ title, content, isFull }) => (
            <div key={`project-info-${title}`} className={cn("flex flex-col gap-1", isFull && "w-full")}>
              <p className="text-sm font-medium text-foreground/50">{title}</p>
              <div className="text-sm font-semibold text-foreground/80">{content}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 라이브 데모 iframe embed */}
      {liveDemoLink && (
        <div className="mt-8">
          <LiveDemoEmbed url={liveDemoLink.href} label={liveDemoLink.label} />
        </div>
      )}

      <div className="w-full h-[1px] min-h-[1px] bg-foreground/10 my-3 md:my-4" />

      {Detail ? (
        <div id="project-modal-content">
          <Detail />
        </div>
      ) : (
        <div id="project-modal-content" className="text-sm md:text-base flex flex-col gap-2">
          <p className="font-semibold text-base md:text-lg">상세 내용</p>
          <ol className="list-decimal break-keep">
            {items.map((item, index) => (
              <li key={`project-item-${index}`} className="mb-6 md:mb-8 last:mb-0">
                <span>{item.title}</span>
                <div className="w-0.5 h-2" />
                {item.content && (
                  <ul className="text-foreground/80 marker:text-foreground/60">
                    {item.content.map((text, contentIndex) => (
                      <li key={`project-desc-${index}-${contentIndex}`} className="mb-1 last:mb-0">
                        {text}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
    </>
  );
}
