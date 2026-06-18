import { Inbox } from "lucide-react";

export default function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="border border-dashed border-ink-line rounded-lg py-14 px-6 flex flex-col items-center text-center">
      <div className="h-12 w-12 rounded-full bg-ink-line/40 flex items-center justify-center mb-4">
        <Inbox className="h-5 w-5 text-paper-dim" />
      </div>
      <p className="font-display font-bold text-lg">No applications yet</p>
      <p className="text-sm text-paper-dim mt-1 max-w-sm">
        Add the first job you applied to and start tracking where it stands in the
        pipeline.
      </p>
      <button
        onClick={onAdd}
        className="mt-5 rounded-md bg-amber text-ink font-medium px-5 py-2.5 hover:bg-amber/90 transition-colors"
      >
        Add your first application
      </button>
    </div>
  );
}
