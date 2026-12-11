import { GitHubCalendar } from "react-github-calendar";
import { ArrowUpRight } from "lucide-react";
import { OrnateCard, SectionTitle } from "./frame";

export const Contributions = ({ isDark }: { isDark: boolean }) => {
  return (
    <section id="github" className="py-20">
      <SectionTitle index={5} title="Daily Practice" hindi="साधना" meaning="sadhana: showing up, every single day" />
      <div className="reveal mx-auto max-w-4xl">
        <OrnateCard className="p-6 sm:p-8">
          <div className="overflow-x-auto text-ink">
            <GitHubCalendar
              username="ashwani1122"
              blockSize={12}
              blockMargin={4}
              blockRadius={6}
              fontSize={13}
              colorScheme={isDark ? "dark" : "light"}
              theme={{
                light: ["#efe3c8", "#f6cf7a", "#e9a23b", "#c8541f", "#8f1426"],
                dark: ["#241f42", "#5a3f2a", "#a8642a", "#e39a35", "#f4c542"],
              }}
            />
          </div>
        </OrnateCard>
        <div className="mt-6 text-center">
          <a
            href="https://github.com/ashwani1122"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-serif text-lg font-semibold text-kumkum underline decoration-gold decoration-2 underline-offset-4"
          >
            See the full GitHub profile <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
