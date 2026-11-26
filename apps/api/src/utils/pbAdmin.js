// Server-side PocketBase admin helpers for the isolated Stripe test flow.
//
// These use raw fetch + the superuser token (the same pattern as the existing
// stripe-webhook route) rather than the eager SDK client, so a missing
// PB_SUPERUSER_* credential never crashes the Express process on startup — a
// failed lookup/update simply surfaces as an error the route handler reports.
//
// All filter values are single-quote-escaped before interpolation to prevent
// filter injection. These helpers are only ever called with server-generated
// ids/refs or the customer email captured at test checkout.

const PB_HOST = process.env.POCKETBASE_HOST || 'http://localhost:8090';

function escapeFilterValue(value) {
	return String(value == null ? '' : value).replace(/'/g, "''");
}

export function isPbAdminConfigured() {
	return Boolean(process.env.PB_SUPERUSER_EMAIL) && Boolean(process.env.PB_SUPERUSER_PASSWORD);
}

export async function getPbAdminToken() {
	const email = process.env.PB_SUPERUSER_EMAIL;
	const password = process.env.PB_SUPERUSER_PASSWORD;
	if (!email || !password) {
		return null;
	}
	const resp = await fetch(`${PB_HOST}/api/collections/_superusers/auth-with-password`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ identity: email, password }),
	});
	if (!resp.ok) {
		throw new Error(`pb admin auth failed: ${resp.status} ${resp.statusText}`);
	}
	const data = await resp.json();
	return data.token;
}

export async function pbFindOne(collection, filter) {
	const token = await getPbAdminToken();
	if (!token) {
		throw new Error('PocketBase admin credentials not configured');
	}
	const url = `${PB_HOST}/api/collections/${encodeURIComponent(collection)}/records?filter=${encodeURIComponent(filter)}&perPage=1`;
	const resp = await fetch(url, { headers: { Authorization: token } });
	if (!resp.ok) {
		throw new Error(`pb find ${collection} failed: ${resp.status} ${resp.statusText}`);
	}
	const data = await resp.json();
	return (data.items && data.items[0]) || null;
}

export async function pbList(collection, filter, sort = '-created') {
	const token = await getPbAdminToken();
	if (!token) {
		throw new Error('PocketBase admin credentials not configured');
	}
	const params = new URLSearchParams({ filter, sort, perPage: '100' });
	const resp = await fetch(`${PB_HOST}/api/collections/${encodeURIComponent(collection)}/records?${params.toString()}`, {
		headers: { Authorization: token },
	});
	if (!resp.ok) {
		throw new Error(`pb list ${collection} failed: ${resp.status} ${resp.statusText}`);
	}
	const data = await resp.json();
	return data.items || [];
}

export async function pbCreate(collection, record) {
	const token = await getPbAdminToken();
	if (!token) {
		throw new Error('PocketBase admin credentials not configured');
	}
	const resp = await fetch(`${PB_HOST}/api/collections/${encodeURIComponent(collection)}/records`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', Authorization: token },
		body: JSON.stringify(record),
	});
	if (!resp.ok) {
		const body = await resp.text();
		throw new Error(`pb create ${collection} failed: ${resp.status} ${resp.statusText} ${body}`);
	}
	return resp.json();
}

export async function pbDeleteByFilter(collection, filter) {
	const token = await getPbAdminToken();
	if (!token) {
		throw new Error('PocketBase admin credentials not configured');
	}
	const params = new URLSearchParams({ filter, sort: '-created', perPage: '100' });
	const resp = await fetch(`${PB_HOST}/api/collections/${encodeURIComponent(collection)}/records?${params.toString()}`, {
		headers: { Authorization: token },
	});
	if (!resp.ok) {
		throw new Error(`pb list-for-delete ${collection} failed: ${resp.status} ${resp.statusText}`);
	}
	const data = await resp.json();
	let count = 0;
	for (const item of data.items || []) {
		const delResp = await fetch(`${PB_HOST}/api/collections/${encodeURIComponent(collection)}/records/${encodeURIComponent(item.id)}`, {
			method: 'DELETE',
			headers: { Authorization: token },
		});
		if (delResp.ok || delResp.status === 404) count += 1;
	}
	return count;
}

export async function pbUpdate(collection, id, patch) {
	const token = await getPbAdminToken();
	if (!token) {
		throw new Error('PocketBase admin credentials not configured');
	}
	const resp = await fetch(`${PB_HOST}/api/collections/${encodeURIComponent(collection)}/records/${encodeURIComponent(id)}`, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json', Authorization: token },
		body: JSON.stringify(patch),
	});
	if (!resp.ok) {
		const body = await resp.text();
		throw new Error(`pb update ${collection} failed: ${resp.status} ${resp.statusText} ${body}`);
	}
	return resp.json();
}

export { escapeFilterValue };
