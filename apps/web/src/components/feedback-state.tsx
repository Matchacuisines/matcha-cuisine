import { AlertCircle, Leaf, LoaderCircle } from "lucide-react";

type FeedbackStateProps = {
  type: "loading" | "empty" | "error";
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

const stateContent = {
  loading: {
    icon: LoaderCircle,
    title: "A little matcha magic is on its way...",
    description: "Please give us a moment while everything loads.",
  },
  empty: {
    icon: Leaf,
    title: "It's a little quiet here",
    description: "There's nothing to show just yet. Check back soon!",
  },
  error: {
    icon: AlertCircle,
    title: "Oops, something went wrong",
    description: "We couldn't load this right now. Please try again.",
  },
};

export default function FeedbackState({
  type,
  title,
  description,
  actionLabel,
  onAction,
}: FeedbackStateProps) {
  const content = stateContent[type];
  const Icon = content.icon;

  return (
    <section
      className={`feedback-state feedback-state-${type}`}
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
    >
      <div className="feedback-state-icon" aria-hidden="true">
        <Icon
          size={28}
          strokeWidth={1.6}
          className={type === "loading" ? "feedback-spinner" : ""}
        />
      </div>

      <h2>{title ?? content.title}</h2>
      <p>{description ?? content.description}</p>

      {actionLabel && onAction && (
        <button
          type="button"
          className="button-primary feedback-state-action"
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </section>
  );
}