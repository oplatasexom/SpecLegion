import type { ContentBlock, ContentListItem, ContentSteps } from "@/shared/api/types";
import RefundIcon from "@/shared/assets/icons/help/return-refund.svg";
import StatementIcon from "@/shared/assets/icons/help/return-statement.svg";
import MailIcon from "@/shared/assets/icons/ui/mail.svg";
import { cn } from "@/shared/lib/cn";

import { RichText } from "./rich-text";

const STEP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "return-statement": StatementIcon,
  "return-mail": MailIcon,
  "return-refund": RefundIcon,
};

export function ContentBlocks({
  blocks,
  className,
}: {
  blocks: ContentBlock[];
  className?: string;
}) {
  return (
    <div className={cn("text-brand-900", className)}>
      {blocks.map((block, index) => (
        <Block key={index} block={block} first={index === 0} />
      ))}
    </div>
  );
}

function Block({ block, first }: { block: ContentBlock; first: boolean }) {
  switch (block.type) {
    case "heading":
      return block.level === 2 ? (
        <h2
          className={cn(
            "text-xl font-bold text-brand-900 lg:text-2xl",
            first ? "mb-4" : "mt-10 mb-4",
          )}
        >
          {block.text}
        </h2>
      ) : (
        <h3
          className={cn(
            "text-base font-semibold text-brand-900 lg:text-lg",
            first ? "mb-3" : "mt-7 mb-3",
          )}
        >
          {block.text}
        </h3>
      );

    case "paragraph":
      return (
        <p
          className={cn(
            "mb-4 leading-relaxed",
            block.lead ? "font-semibold text-brand-900" : "text-ink-muted",
          )}
        >
          <RichText text={block.text} links={block.links} />
        </p>
      );

    case "list":
      return <List ordered={block.ordered} items={block.items} />;

    case "steps":
      return <Steps items={block.items} />;
  }
}

function List({ ordered, items }: { ordered?: boolean; items: ContentListItem[] }) {
  const Tag = ordered ? "ol" : "ul";

  return (
    <Tag
      className={cn(
        "mb-4 flex flex-col gap-3",
        ordered && "list-decimal pl-5 marker:font-semibold marker:text-brand-900",
      )}
    >
      {items.map((item, index) => (
        <li key={index} className={cn(!ordered && "flex gap-2.5")}>
          {!ordered && (
            <span aria-hidden className="shrink-0 text-ink-muted">
              —
            </span>
          )}

          <div className="min-w-0 flex-1">
            {item.title && <p className="font-semibold text-brand-900">{item.title}</p>}

            {item.text && (
              <p
                className={cn("leading-relaxed text-ink-muted", item.title && "mt-0.5")}
              >
                <RichText text={item.text} links={item.links} />
              </p>
            )}

            {item.items && item.items.length > 0 && (
              <ul className="mt-3 flex flex-col gap-3">
                {item.items.map((nested, nestedIndex) => (
                  <li key={nestedIndex} className="flex gap-2.5">
                    <span aria-hidden className="shrink-0 text-ink-muted">
                      —
                    </span>

                    <div className="min-w-0 flex-1">
                      {nested.title && (
                        <p className="font-semibold text-brand-900">{nested.title}</p>
                      )}
                      <p
                        className={cn(
                          "leading-relaxed text-ink-muted",
                          nested.title && "mt-0.5",
                        )}
                      >
                        <RichText text={nested.text} links={nested.links} />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </Tag>
  );
}

function Steps({ items }: { items: ContentSteps["items"] }) {
  return (
    <ol className="mt-6 mb-4 grid gap-8 sm:grid-cols-3">
      {items.map((step, index) => {
        const Icon = STEP_ICONS[step.icon];

        return (
          <li key={index} className="flex flex-col items-center text-center">
            {Icon && <Icon className="size-12 text-accent-500" />}

            <p className="mt-3 font-semibold text-brand-900">{step.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              <RichText text={step.text} links={step.links} />
            </p>
          </li>
        );
      })}
    </ol>
  );
}
