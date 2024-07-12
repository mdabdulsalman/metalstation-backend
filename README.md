
## Metal Station - Backend API Reference

### Tech Stack

**Server:** Node, Express

**DataBase:** MongoDB

---

## API Reference

### Admin : : Routes 

#### Register A New Admin 

```http
  POST /auth/admin/register
```

| Parameter | Type     | Description                |
| :-------- | :------- | :------------------------- |
| `email` | `string` | **Required**.  |
| `password` | `string` | **Required**. |

#### Login as Admin 

```http
  POST /auth/admin/login
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `email`   | `string` | **Required**. |
| `password`   | `string` | **Required**. |

---
