import type { ActivityEvent } from "../../lib/activity";
import { formatDateTime } from "../../lib/format";

export function ActivityList({
  events,
  actor,
}: {
  events: ActivityEvent[];
  actor: string;
}) {
  return (
    <ol className="activity">
      {events.map((event) => (
        <li key={event.id}>
          <div>
            <p>
              {event.action} <strong>{event.resource}</strong>
            </p>
            <p className="muted">{actor}</p>
          </div>
          <time className="muted" dateTime={event.createdAt}>
            {formatDateTime(event.createdAt)}
          </time>
        </li>
      ))}
    </ol>
  );
}
