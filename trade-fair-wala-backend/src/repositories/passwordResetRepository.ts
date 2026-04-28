import type { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";

type PasswordResetTokenRow = {
  id: bigint;
  user_id: bigint;
  otp_hash: string;
  expires_at: Date;
  used_at: Date | null;
};

export async function createPasswordResetToken(
  pool: Pool,
  input: { userId: bigint; otpHash: string; expiresAt: Date }
): Promise<void> {
  await pool.query<ResultSetHeader>(
    `INSERT INTO password_reset_tokens (user_id, otp_hash, expires_at)
     VALUES (?, ?, ?)`,
    [input.userId, input.otpHash, input.expiresAt]
  );
}

export async function findLatestActiveTokenByUserId(pool: Pool, userId: bigint): Promise<PasswordResetTokenRow | null> {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT id, user_id, otp_hash, expires_at, used_at
     FROM password_reset_tokens
     WHERE user_id = ? AND used_at IS NULL
     ORDER BY id DESC
     LIMIT 1`,
    [userId]
  );
  if (!rows.length) return null;
  const r = rows[0] as unknown as PasswordResetTokenRow;
  return {
    ...r,
    id: BigInt(r.id as unknown as string),
    user_id: BigInt(r.user_id as unknown as string),
  };
}

export async function markTokenUsed(pool: Pool, tokenId: bigint): Promise<boolean> {
  const [r] = await pool.query<ResultSetHeader>(
    "UPDATE password_reset_tokens SET used_at = NOW() WHERE id = ? AND used_at IS NULL",
    [tokenId]
  );
  return r.affectedRows > 0;
}

