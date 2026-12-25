# Coinzy API

Authentication is not connected yet. During this step, requests use the temporary demo user.

| Method and path | Purpose |
| --- | --- |
| `GET /categories` | List shared categories and the demo user's categories. |
| `POST /expenses` | Create a personal expense. Returns `201 Created`. |
| `GET /expenses` | List personal expenses, newest date first. Optional `date_from` and `date_to` query parameters use `YYYY-MM-DD`. |
| `PATCH /expenses/{id}` | Update fields on one personal expense. |
| `DELETE /expenses/{id}` | Delete one personal expense. Returns `204 No Content`. |

## Examples

`GET /categories` response:

```json
[
  { "id": 1, "name": "Food", "emoji": "🍽️" },
  { "id": 2, "name": "Transport", "emoji": "🚗" }
]
```

`POST /expenses` request:

```json
{
  "title": "Lunch with friends",
  "amount_minor": 24000,
  "category_id": 1,
  "expense_date": "2026-12-26",
  "note": "Split 3 ways, my share"
}
```

`POST /expenses` response (`201 Created`):

```json
{
  "id": 17,
  "title": "Lunch with friends",
  "amount_minor": 24000,
  "currency": "INR",
  "category_id": 1,
  "expense_date": "2026-12-26",
  "note": "Split 3 ways, my share",
  "created_at": "2026-12-26T10:30:00Z"
}
```

`GET /expenses?date_from=2026-12-01&date_to=2026-12-31` returns a list of objects with the same fields as the POST response.

`PATCH /expenses/17` request:

```json
{ "note": "Paid my share" }
```

The PATCH response is the updated expense object. DELETE returns an empty response body.
