"use client";

import { useRouter } from "next/navigation";
import { createProject } from "../../api/project.service";
import { useWorkspace } from "../../lib/workspace";
import { NameDialog } from "../ui/NameDialog";

export function NewProjectDialog({ onClose }: { onClose: () => void }) {
  const { reload } = useWorkspace();
  const router = useRouter();

  return (
    <NameDialog
      title="New project"
      label="Project name"
      submitLabel="Create project"
      onClose={onClose}
      onSubmit={async (name) => {
        const project = await createProject(name);
        await reload();
        router.push(`/projects/${project.id}`);
      }}
    />
  );
}
