import { test, expect, type APIRequestContext } from '@playwright/test';

/**
 * CRUD tests for the Restful Booker API.
 * The admin account below is the public demo account from the API documentation.
 */
const ADMIN = { username: 'admin', password: 'password123' };

const newBooking = {
  firstname: 'Jane',
  lastname: 'Tester',
  totalprice: 250,
  depositpaid: true,
  bookingdates: { checkin: '2027-03-01', checkout: '2027-03-05' },
  additionalneeds: 'Breakfast',
};

async function getToken(request: APIRequestContext): Promise<string> {
  const response = await request.post('/auth', { data: ADMIN });
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.token).toBeTruthy();
  return body.token;
}

test.describe('Booking API', () => {
  test('health check responds', async ({ request }) => {
    const response = await request.get('/ping');
    expect(response.status()).toBe(201);
  });

  test('returns a list of booking ids', async ({ request }) => {
    const response = await request.get('/booking');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('bookingid');
  });

  test('auth with wrong password is rejected', async ({ request }) => {
    const response = await request.post('/auth', {
      data: { username: 'admin', password: 'wrong' },
    });
    const body = await response.json();
    expect(body).toEqual({ reason: 'Bad credentials' });
  });

  test('full lifecycle: create, read, update, delete', async ({ request }) => {
    // Create
    const created = await request.post('/booking', { data: newBooking });
    expect(created.status()).toBe(200);
    const { bookingid, booking } = await created.json();
    expect(bookingid).toEqual(expect.any(Number));
    expect(booking).toMatchObject(newBooking);

    // Read
    const fetched = await request.get(`/booking/${bookingid}`);
    expect(fetched.status()).toBe(200);
    expect(await fetched.json()).toMatchObject(newBooking);

    // Update (requires auth token)
    const token = await getToken(request);
    const updatedData = { ...newBooking, totalprice: 300, additionalneeds: 'Late checkout' };
    const updated = await request.put(`/booking/${bookingid}`, {
      data: updatedData,
      headers: { Cookie: `token=${token}` },
    });
    expect(updated.status()).toBe(200);
    expect(await updated.json()).toMatchObject(updatedData);

    // Delete
    const deleted = await request.delete(`/booking/${bookingid}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect(deleted.status()).toBe(201);

    // Verify it is gone
    const afterDelete = await request.get(`/booking/${bookingid}`);
    expect(afterDelete.status()).toBe(404);
  });

  test('update without a token is forbidden', async ({ request }) => {
    const created = await request.post('/booking', { data: newBooking });
    const { bookingid } = await created.json();

    const response = await request.put(`/booking/${bookingid}`, { data: newBooking });
    expect(response.status()).toBe(403);
  });
});
