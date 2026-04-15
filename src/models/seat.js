export async function getAllSeats(pool) {
  const result = await pool.query('select * from seats order by id');
  return result.rows;
}

export async function bookSeat(pool, id, username) {
  const conn = await pool.connect();
  try {
    await conn.query('BEGIN');
    const lockSql =
      'SELECT * FROM seats where id = $1 and isbooked = 0 FOR UPDATE';
    const result = await conn.query(lockSql, [id]);
    if (result.rowCount === 0) {
      return { error: 'Seat already booked' };
    }

    const updateSql = 'update seats set isbooked = 1, name = $2 where id = $1';
    await conn.query(updateSql, [id, username]);
    await conn.query('COMMIT');
    return { success: true };
  } catch (ex) {
    await conn.query('ROLLBACK');
    throw ex;
  } finally {
    conn.release();
  }
}

export async function getUserBookings(pool, username) {
  const result = await pool.query(
    'SELECT * FROM seats WHERE isbooked = 1 AND name = $1 ORDER BY id',
    [username]
  );
  return result.rows;
}
