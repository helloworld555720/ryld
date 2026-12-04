import { z } from "zod";

/**
 * A group is the parent a job belongs to. `POST /groups/` answers `201` with
 * the created row (verified 2026-12-04):
 *
 *   {"name":"probe-…","id":"<uuid>","user_id":"<uuid>"}
 *
 * Only `id` is load-bearing — it is linked into the job as `group_id`. The rest
 * is deliberately not validated: nothing reads it, and `catchall` keeps a new
 * or changed field from failing project creation. The name is generated here
 * and need not be unique upstream.
 */
export const groupSchema = z
  .object({ id: z.uuid() })
  .catchall(z.unknown());

export type Group = z.infer<typeof groupSchema>;
