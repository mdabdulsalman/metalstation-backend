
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
### User : : Routes 

#### Register A New User  

```http
  POST /auth/user/register
```

| Parameter | Type     | Description                |
| :-------- | :------- | :------------------------- |
| `email` | `string` | **Required**.  |
| `password` | `string` | **Required**. |
| `phone` | `string` | **Required**. |

#### Login as User 

```http
  POST /auth/user/login
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `email`   | `string` | **Required**. |
| `password`   | `string` | **Required**. |

#### Edit User Info  

```http
  PUT /auth/user/edit 
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `authToken`   | `string` | **Required**. Header Parameter|
| `name`   | `string` | *If user Wants to edit*. |
| `phone`   | `string` | *If user wants to edit*. |

#### Password reset || Forgot password 

```http
  POST /auth/user/reset 
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `email`   | `string` | *just to send otp*. |

#### Verify the OTP sent to email (email verification)

```http
  POST /auth/user/verify 
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `email`   | `string` | *email of the user*. |
| `otp`   | `number` | *otp sent to email*. |
| `password`   | `string` | *if user wants to change the password*. |

#### Google Login 

```http
  POST /auth/user/googlelogin
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `tokenId`   | `string` | *comes from google*. |
| `otp`   | `number` | *otp sent to email*. |
| `password`   | `string` | *if user wants to change the password*. |

--- 
