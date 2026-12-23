import type { PrismaService } from "../../../prisma.service";

export async function listParents(
  prisma: PrismaService,
  spaceId: number,
): Promise<{ id: number }[]> {
  const space = prisma.db.sql.public.spaces;
  const spaceCheck = prisma.db.raw.sql`WITH RECURSIVE ancestors AS (
      SELECT id, "parent_space_id"
      FROM "spaces"
      WHERE id = ${spaceId}

      UNION ALL

      SELECT c.id, c."parent_space_id"
      FROM "spaces" c
      INNER JOIN ancestors a ON c.id = a."parent_space_id"
    )
      SELECT * FROM ancestors `
    .returnsRow({ id: space.columns.id })
    .build();
  const result = prisma.db.query(spaceCheck);
  return await result;
}
