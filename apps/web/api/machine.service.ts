import { request } from "./client";
import type { Machine } from "./types";

export const listMachines = () => request<Machine[]>({ url: "/machines" });

// The client secret is only ever returned by this call.
export const createMachine = (environmentId: string, name: string) =>
  request<Machine & { clientSecret: string }>({
    method: "post",
    url: "/machines",
    data: { environmentId, name },
  });

export const revokeMachine = (id: string) =>
  request<null>({ method: "delete", url: `/machines/${id}` });
