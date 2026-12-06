const assert = require('node:assert/strict');
const test = require('node:test');
const pool = require('../db');
const app = require('../server');

let server;
let baseUrl;

test.before(async () => {
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
    await new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
    });
});

test('CRUD routes are mounted and return expected responses', async () => {
    const originalQuery = pool.query;
    const queries = [];
    pool.query = async (sql, values = []) => {
        queries.push({ sql, values });
        if (sql.startsWith('SELECT')) {
            if (sql.includes('FROM users')) {
                return {
                    rows: [{
                        id: 1,
                        full_name: 'Test User',
                        email: 'user@example.test',
                        phone: null,
                        created_at: null
                    }]
                };
            }
            return {
                rows: [{
                    id: 1,
                    category_name: 'Food',
                    description: null,
                    created_at: null
                }]
            };
        }
        if (sql.startsWith('INSERT')) {
            return {
                rows: [{
                    id: 2,
                    category_name: 'Drinks',
                    description: 'Beverages',
                    created_at: null
                }]
            };
        }
        if (sql.startsWith('UPDATE')) {
            return {
                rows: [{
                    id: 1,
                    category_name: 'Updated',
                    description: null,
                    created_at: null
                }]
            };
        }
        if (sql.startsWith('DELETE')) {
            return { rows: [{ id: 1 }] };
        }
        throw new Error(`Unexpected SQL: ${sql}`);
    };

    try {
        const categoryList = await fetch(`${baseUrl}/categories`);
        assert.equal(categoryList.status, 200);
        assert.deepEqual(await categoryList.json(), [{
            id: 1,
            category_name: 'Food',
            description: null,
            created_at: null
        }]);

        const category = await fetch(`${baseUrl}/categories/1`);
        assert.equal(category.status, 200);

        const created = await fetch(`${baseUrl}/categories`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ category_name: 'Drinks', description: 'Beverages' })
        });
        assert.equal(created.status, 201);
        assert.deepEqual((await created.json()).category, {
            id: 2,
            category_name: 'Drinks',
            description: 'Beverages',
            created_at: null
        });

        const updated = await fetch(`${baseUrl}/categories/1`, {
            method: 'PUT',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ category_name: 'Updated' })
        });
        assert.equal(updated.status, 200);

        const deleted = await fetch(`${baseUrl}/categories/1`, { method: 'DELETE' });
        assert.equal(deleted.status, 204);

        const productsDelete = await fetch(`${baseUrl}/products/3`, { method: 'DELETE' });
        assert.equal(productsDelete.status, 204);

        const users = await fetch(`${baseUrl}/users`);
        assert.equal(users.status, 200);
        assert.equal((await users.json())[0].password, undefined);
        assert.match(
            queries.find(({ sql }) => sql.includes('FROM users')).sql,
            /id, full_name, email/
        );

        for (const [path, table] of [
            ['/categories', 'categories'],
            ['/users', 'users'],
            ['/orders', 'orders'],
            ['/orderitems', 'order_items']
        ]) {
            const response = await fetch(`${baseUrl}${path}`);
            assert.equal(response.status, 200);
            assert.ok(queries.some(({ sql }) => sql.includes(`FROM ${table}`)));
        }
    } finally {
        pool.query = originalQuery;
    }
});
