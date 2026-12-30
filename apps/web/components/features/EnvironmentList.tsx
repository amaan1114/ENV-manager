import Link from "next/link";
import type { Environment, Machine, Secret } from "../../api/types";
import { plural } from "../../lib/format";

type Props = {
  environments: Environment[];
  secrets: Secret[];
  machines: Machine[];
  projectName?: (projectId: string) => string | undefined;
};

// One row per environment with its secret count and connected machines.
export function EnvironmentList(props: Props) {
  return (
    <ul className="environments">
      {props.environments.map((environment) => {
        const secrets = props.secrets.filter(
          (s) => s.environmentId === environment.id,
        );
        const machines = props.machines.filter(
          (m) => m.environmentId === environment.id,
        );
        const project = props.projectName?.(environment.projectId);

        return (
          <li key={environment.id}>
            <Link
              href={`/projects/${environment.projectId}/environments/${environment.id}`}
            >
              <strong>
                {project ? `${project} / ` : ""}
                {environment.name}
              </strong>
              <span className="muted">{plural(secrets.length, "secret")}</span>
              <span className="muted">
                {machines.map((m) => m.name).join(", ") || "No machine"}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
