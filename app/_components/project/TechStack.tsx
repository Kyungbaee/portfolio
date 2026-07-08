/* eslint-disable @next/next/no-img-element */

// 기술명 → public/assets/skills 아이콘 파일명 매핑 (없으면 텍스트만 노출)
const ICON: Record<string, string> = {
  Java: "Java",
  "Spring Boot": "SpringBoot",
  Python: "Python",
  "C++": "CPP",
  TypeScript: "TypeScript",
  FastAPI: "FastAPI",
  PyTorch: "PyTorch",
  HuggingFace: "HuggingFace",
  React: "React",
  PostgreSQL: "PostgreSQL",
  MySQL: "MySQL",
  SQL: "SQL",
  AWS: "AWS",
  Docker: "Docker",
  Nginx: "Nginx",
  Git: "Git",
  Tableau: "Tableau",
  MCP: "MCP",
  Smithery: "Smithery",
};

export default function TechStack({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map(name => {
        const icon = ICON[name];
        return (
          <span
            key={name}
            className="inline-flex items-center gap-1.5 rounded-full bg-white ring-1 ring-foreground/10 shadow-sm px-2.5 py-1 text-xs md:text-sm font-semibold text-foreground/80"
          >
            {icon && <img src={`/assets/skills/${icon}.svg`} alt="" className="w-4 h-4 md:w-5 md:h-5 object-contain" />}
            <span>{name}</span>
          </span>
        );
      })}
    </div>
  );
}
