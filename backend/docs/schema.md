# Coinzy database schema

- **users** stores account names, unique email addresses, password hashes, and creation times.
- **groups** stores shared expense groups and the user who created each one.
- **group_members** links users to groups and records when they joined; its two IDs form the primary key.
- **categories** stores shared default categories (`user_id` is null) and user-owned categories.
- **expenses** stores personal or group expenses, the payer, optional category and group, date, note, and integer paise amount.
- **expense_splits** stores each user's integer paise share of an expense, once per expense and user.
- **settlements** stores a positive integer paise payment between two users in a group.

```text
users ──< groups (created_by)
users >──< groups through group_members
users ──< expenses (paid_by) >── groups (optional)
categories ──< expenses (optional)
expenses ──< expense_splits >── users
groups ──< settlements >── users (from_user and to_user)
```
