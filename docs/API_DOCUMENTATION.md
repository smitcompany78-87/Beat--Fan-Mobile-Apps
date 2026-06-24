---
title: Beat Fan Latest
language_tabs:
  - shell: Shell
  - http: HTTP
  - javascript: JavaScript
  - ruby: Ruby
  - python: Python
  - php: PHP
  - java: Java
  - go: Go
toc_footers: []
includes: []
search: true
code_clipboard: true
highlight_theme: darkula
headingLevel: 2
generator: '@tarslib/widdershins v4.0.30'
---

# Beat Fan Latest

Base URLs:

# Authentication

- HTTP Authentication, scheme: bearer

# Default

## POST add seats

POST /event/seats/add

> Body Parameters

```json
{
  "seats": [
    {
      "event_id": 4,
      "event_ticket_type_id": 1,
      "seat_number": "G1",
      "position": "R1C1"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 1,
      "seat_number": "G2",
      "position": "R1C2"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 1,
      "seat_number": "G3",
      "position": "R1C3"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 1,
      "seat_number": "G4",
      "position": "R1C4"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 1,
      "seat_number": "G5",
      "position": "R1C5"
    },

    {
      "event_id": 1,
      "event_ticket_type_id": 1,
      "seat_number": "G6",
      "position": "R2C1"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 1,
      "seat_number": "G7",
      "position": "R2C2"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 1,
      "seat_number": "G8",
      "position": "R2C3"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 1,
      "seat_number": "G9",
      "position": "R2C4"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 1,
      "seat_number": "G10",
      "position": "R2C5"
    },

    {
      "event_id": 1,
      "event_ticket_type_id": 2,
      "seat_number": "V1",
      "position": "R3C1"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 2,
      "seat_number": "V2",
      "position": "R3C2"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 2,
      "seat_number": "V3",
      "position": "R3C3"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 2,
      "seat_number": "V4",
      "position": "R3C4"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 2,
      "seat_number": "V5",
      "position": "R3C5"
    },

    {
      "event_id": 1,
      "event_ticket_type_id": 2,
      "seat_number": "V6",
      "position": "R4C1"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 2,
      "seat_number": "V7",
      "position": "R4C2"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 2,
      "seat_number": "V8",
      "position": "R4C3"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 2,
      "seat_number": "V9",
      "position": "R4C4"
    },
    {
      "event_id": 1,
      "event_ticket_type_id": 2,
      "seat_number": "V10",
      "position": "R4C5"
    }
  ]
}
```

### Params

| Name                    | Location | Type     | Required | Description |
| ----------------------- | -------- | -------- | -------- | ----------- |
| Accept                  | header   | string   | yes      | none        |
| body                    | body     | object   | no       | none        |
| » seats                 | body     | [object] | yes      | none        |
| »» event_id             | body     | integer  | yes      | none        |
| »» event_ticket_type_id | body     | integer  | yes      | none        |
| »» seat_number          | body     | string   | yes      | none        |
| »» position             | body     | string   | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Seats created successfully.",
  "data": null
}
```

> 422 Response

```json
{
  "status": "failed",
  "code": 422,
  "message": "Seats already created for event ticket type ID: 1"
}
```

### Responses

| HTTP Status Code | Meaning                                                                  | Description | Data schema |
| ---------------- | ------------------------------------------------------------------------ | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)                  | none        | Inline      |
| 422              | [Unprocessable Entity](https://tools.ietf.org/html/rfc2518#section-10.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |
| » data    | null    | true     | none         |       | none        |

HTTP Status Code **422**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |

# Auth

## POST register

POST /register

> Body Parameters

```yaml
name: ashar ahmed
email: asharjelani08@gmail.com
phone: '+966541231233'
type: customer
password: '12345678'
password_confirmation: '12345678'
```

### Params

| Name                    | Location | Type   | Required | Description                                   |
| ----------------------- | -------- | ------ | -------- | --------------------------------------------- |
| Accept                  | header   | string | yes      | none                                          |
| body                    | body     | object | no       | none                                          |
| » name                  | body     | string | yes      | required and must be string                   |
| » email                 | body     | string | yes      | required and must be unique                   |
| » phone                 | body     | string | yes      | required and must be phone                    |
| » type                  | body     | string | yes      | required and can only be customer or provider |
| » password              | body     | string | yes      | required, must be 8 characters                |
| » password_confirmation | body     | string | yes      | none                                          |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "user registered successfully",
  "data": {
    "token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIwMTlkMjAzNC04Y2NiLTczZWMtOGE2Ni02ZjdhZGMyMTYyZGQiLCJqdGkiOiJlNjIyOThiY2Y4MmFlZjA2NDM3MjdiZjcwN2ExZjA2ZGQyMmJmZjAzZTBkYWQ4OGNhZDBiOWQwNmQ0MjFjMDQ5ZGQzYWQ5NzQ0MzU1MDI2NCIsImlhdCI6MTc3NDM2MjQwMS43Mzc5MDgsIm5iZiI6MTc3NDM2MjQwMS43Mzc5MTIsImV4cCI6MTgwNTg5ODQwMS43MjA3NjUsInN1YiI6IjEiLCJzY29wZXMiOltdfQ.WvQfNTKWixP4AGanYFr6IFXJpyNhWyWKMV3uDuIDV0v2H0C2B6-CZEP6A4FKXesMLekTH5TY6IRA5kFlWErt8LjYHh4Jz3fCVczEcgfLUXdJQLHUO1h2vVEaMh6skEUtlDQdADTdV_6pIgqA-kNF-R7MKxrbar6mEU6_qzeM7uzW3JN9Tme0zCvmD1kgiB-y0ziUqOR0wevCnqCLWRGqJYbQ_gYc2fWoBTHEhzNhb2YT333laRKiXuEk80McNwvsUFW0gIOT95J2DbpQvY13-JqFkPF2BY_sKnrudIhfHmz_SSBF4f4Wme2kniv-bPxdsOW7kPkX8u9lcEdDuBml5TA-x77q0hJ0lR7s9Ez6qOh-MQLDhygPkRK731DwXljAJ87qdCKgnV4dZV2oItQbKVAcH2AtvlV6GwHdt1WfAZ0ahFEUIpaItCZ1cUQ8vXrHkJTq7PUcZuBdDVvBkULIUw4nj6OgUH2OooyXWa0z5fnIjfVpnik06Q-iCSyVIs0pzlWsciNVs5L8NxQXO2orVIomdA4CaJ2tllMSaMfv63Q9QMD5nJcnK5_xLs2V8OuQ0l_amJO22gIDxw9lt4cPdUiAmA2cLSKOQ27uXJU9ccOHNRKWh_57nyv5GDQorQmyrdPhP-EQbvKKnM9u0M9HG2xHA0BBmutrD2zEboYl-rc",
    "user": {
      "id": 1,
      "name": "ashar ahmed",
      "email": "moizjelani08@gmail.com",
      "phone": "+966541231231",
      "email_verified_at": null,
      "type": "customer",
      "provider_name": null,
      "provider_id": null,
      "social_login": 0,
      "image": null,
      "created_at": "2026-03-24T14:26:41.000000Z",
      "updated_at": "2026-03-24T14:26:41.000000Z"
    }
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                  | Type    | Required | Restrictions | Title | description |
| --------------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status              | string  | true     | none         |       | none        |
| » code                | integer | true     | none         |       | none        |
| » message             | string  | true     | none         |       | none        |
| » data                | object  | true     | none         |       | none        |
| »» token              | string  | true     | none         |       | none        |
| »» user               | object  | true     | none         |       | none        |
| »»» id                | integer | true     | none         |       | none        |
| »»» name              | string  | true     | none         |       | none        |
| »»» email             | string  | true     | none         |       | none        |
| »»» phone             | string  | true     | none         |       | none        |
| »»» email_verified_at | null    | true     | none         |       | none        |
| »»» type              | string  | true     | none         |       | none        |
| »»» provider_name     | null    | true     | none         |       | none        |
| »»» provider_id       | null    | true     | none         |       | none        |
| »»» social_login      | integer | true     | none         |       | none        |
| »»» image             | null    | true     | none         |       | none        |
| »»» created_at        | string  | true     | none         |       | none        |
| »»» updated_at        | string  | true     | none         |       | none        |

## POST verify otp

POST /verify-otp

> Body Parameters

```yaml
phone: '+966541231231'
token: '5438'
```

### Params

| Name    | Location | Type   | Required | Description                                 |
| ------- | -------- | ------ | -------- | ------------------------------------------- |
| Accept  | header   | string | yes      | none                                        |
| body    | body     | object | no       | none                                        |
| » phone | body     | string | yes      | required and must be phone from users table |
| » token | body     | string | yes      | required and must be 4 digit otp            |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "OTP verified successfully",
  "data": {
    "id": 2,
    "phone": "+966541231231",
    "token": "5438",
    "expires_at": "2026-03-24 15:04:36",
    "created_at": "2026-03-24T14:34:36.000000Z",
    "updated_at": "2026-03-24T14:34:36.000000Z"
  }
}
```

> 422 Response

```json
{
  "status": "failed",
  "code": 422,
  "message": "Invalid or expired OTP"
}
```

### Responses

| HTTP Status Code | Meaning                                                                  | Description | Data schema |
| ---------------- | ------------------------------------------------------------------------ | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)                  | none        | Inline      |
| 422              | [Unprocessable Entity](https://tools.ietf.org/html/rfc2518#section-10.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name          | Type    | Required | Restrictions | Title | description |
| ------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status      | string  | true     | none         |       | none        |
| » code        | integer | true     | none         |       | none        |
| » message     | string  | true     | none         |       | none        |
| » data        | object  | true     | none         |       | none        |
| »» id         | integer | true     | none         |       | none        |
| »» phone      | string  | true     | none         |       | none        |
| »» token      | string  | true     | none         |       | none        |
| »» expires_at | string  | true     | none         |       | none        |
| »» created_at | string  | true     | none         |       | none        |
| »» updated_at | string  | true     | none         |       | none        |

HTTP Status Code **422**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |

## POST Reset password

POST /password/reset

> Body Parameters

```yaml
phone: '+966541231231'
password: '87654321'
password_confirmation: '87654321'
```

### Params

| Name                    | Location | Type   | Required | Description                          |
| ----------------------- | -------- | ------ | -------- | ------------------------------------ |
| Accept                  | header   | string | yes      | none                                 |
| body                    | body     | object | no       | none                                 |
| » phone                 | body     | string | yes      | required and must be from user phone |
| » password              | body     | string | yes      | required                             |
| » password_confirmation | body     | string | yes      | required                             |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "password changed successfully",
  "data": {
    "id": 1,
    "name": "ashar ahmed",
    "email": "moizjelani08@gmail.com",
    "phone": "+966541231231",
    "email_verified_at": null,
    "type": "customer",
    "provider_name": null,
    "provider_id": null,
    "social_login": 0,
    "image": null,
    "created_at": "2026-03-24T14:26:41.000000Z",
    "updated_at": "2026-03-24T14:37:48.000000Z"
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                 | Type    | Required | Restrictions | Title | description |
| -------------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status             | string  | true     | none         |       | none        |
| » code               | integer | true     | none         |       | none        |
| » message            | string  | true     | none         |       | none        |
| » data               | object  | true     | none         |       | none        |
| »» id                | integer | true     | none         |       | none        |
| »» name              | string  | true     | none         |       | none        |
| »» email             | string  | true     | none         |       | none        |
| »» phone             | string  | true     | none         |       | none        |
| »» email_verified_at | null    | true     | none         |       | none        |
| »» type              | string  | true     | none         |       | none        |
| »» provider_name     | null    | true     | none         |       | none        |
| »» provider_id       | null    | true     | none         |       | none        |
| »» social_login      | integer | true     | none         |       | none        |
| »» image             | null    | true     | none         |       | none        |
| »» created_at        | string  | true     | none         |       | none        |
| »» updated_at        | string  | true     | none         |       | none        |

## POST change password

POST /change-password

> Body Parameters

```yaml
current_password: '123456789'
new_password: '12345678'
new_password_confirmation: '12345678'
```

### Params

| Name                        | Location | Type   | Required | Description                           |
| --------------------------- | -------- | ------ | -------- | ------------------------------------- |
| Accept                      | header   | string | yes      | none                                  |
| body                        | body     | object | no       | none                                  |
| » current_password          | body     | string | yes      | required and must be current password |
| » new_password              | body     | string | yes      | required                              |
| » new_password_confirmation | body     | string | yes      | required                              |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Password changed successfully.",
  "data": {
    "id": 1,
    "name": "ashar ahmed",
    "email": "moizjelani08@gmail.com",
    "phone": "+966541231231",
    "email_verified_at": null,
    "type": "customer",
    "provider_name": null,
    "provider_id": null,
    "social_login": 0,
    "image": null,
    "created_at": "2026-03-24T14:26:41.000000Z",
    "updated_at": "2026-03-24T14:42:37.000000Z"
  }
}
```

> 422 Response

```json
{
  "status": "failed",
  "code": 422,
  "message": "Current password is incorrect."
}
```

### Responses

| HTTP Status Code | Meaning                                                                  | Description | Data schema |
| ---------------- | ------------------------------------------------------------------------ | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)                  | none        | Inline      |
| 422              | [Unprocessable Entity](https://tools.ietf.org/html/rfc2518#section-10.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                 | Type    | Required | Restrictions | Title | description |
| -------------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status             | string  | true     | none         |       | none        |
| » code               | integer | true     | none         |       | none        |
| » message            | string  | true     | none         |       | none        |
| » data               | object  | true     | none         |       | none        |
| »» id                | integer | true     | none         |       | none        |
| »» name              | string  | true     | none         |       | none        |
| »» email             | string  | true     | none         |       | none        |
| »» phone             | string  | true     | none         |       | none        |
| »» email_verified_at | null    | true     | none         |       | none        |
| »» type              | string  | true     | none         |       | none        |
| »» provider_name     | null    | true     | none         |       | none        |
| »» provider_id       | null    | true     | none         |       | none        |
| »» social_login      | integer | true     | none         |       | none        |
| »» image             | null    | true     | none         |       | none        |
| »» created_at        | string  | true     | none         |       | none        |
| »» updated_at        | string  | true     | none         |       | none        |

HTTP Status Code **422**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |

## POST send otp (register, forgot)

POST /send-otp

> Body Parameters

```json
{
  "phone": "+966541231231", //required and must be string
  "email": "asharjelani97@gmail.com",
  "type": "register" //default is register, can be register and 'reset'
}
```

### Params

| Name    | Location | Type   | Required | Description |
| ------- | -------- | ------ | -------- | ----------- |
| Accept  | header   | string | yes      | none        |
| body    | body     | object | no       | none        |
| » phone | body     | string | yes      | none        |
| » email | body     | string | yes      | none        |
| » type  | body     | string | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "token sent to phone number",
  "data": 8047
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |
| » data    | integer | true     | none         |       | none        |

## POST login

POST /login

> Body Parameters

```yaml
phone: '+966541231232'
password: '12345678'
type: provider
```

### Params

| Name       | Location | Type   | Required | Description                                              |
| ---------- | -------- | ------ | -------- | -------------------------------------------------------- |
| Accept     | header   | string | yes      | none                                                     |
| body       | body     | object | no       | none                                                     |
| » phone    | body     | string | yes      | required                                                 |
| » password | body     | string | yes      | required                                                 |
| » type     | body     | string | yes      | nullable and can only be admin and customer and provider |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "user logged in successfully",
  "data": {
    "token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIwMTlkMjAzNC04Y2NiLTczZWMtOGE2Ni02ZjdhZGMyMTYyZGQiLCJqdGkiOiJhMDZmNTJiZjkwZDFmODYwNzVhMzVjNTEwMjZjNGFhMDI1NWY2ZTI1OTQ2MGMwYzUxM2EwNDA2N2JhMWUyNDAzNGYwYzFjOGU4ZmQyNGIyOSIsImlhdCI6MTc3NDM2MjQyMy4xNjE1MTQsIm5iZiI6MTc3NDM2MjQyMy4xNjE1MTksImV4cCI6MTgwNTg5ODQyMy4wODQ3OTYsInN1YiI6IjEiLCJzY29wZXMiOltdfQ.gm55I2ofO9xhjKPtf8-_4nTYoQT8Vcc8jlXEIwHk3eDghelkCUDg_qV1F-z_yNv6ONpuvbomsb3CORbB03KZvQkOb-9zRC8318uzN0avTYj4W0WS7-71pT3wFRr71VFu7-hPMuynPTO0bptbSKZ4K9B-VWobGEwuQ25pzUpD_EpW2Vy6r_E7ZS_XOVpiUMeMgRRcN1XfS37g_HmULOPd5Gvkvcitr4b_j8q1S_Tx4Yu4C7uiswZ7C5rDKyAMAUE_XPrtOv8kvo4Y7mCuhuL5aSdsW89XKm3oYYmLaNcMYCNGZJNFPCLnGajpOeIPBf-zS7LPSDtV2HBjv_pIa7Np3wo6rG9omcE7pug3d9u4Kx7ss0S8EPub4KMqZA2Htz4kYf2ivAsQ2GLTw5MfvtiUiEUFCNqJwJlD-TDL0nAi7WGq8zDfhVMEkUNzFUxGbxWtnJ3scN67ZqmEPWW7ZPRjzKJDpjrjhLNZRZanej-C-LgODM2ZA5yZC0Z-vi2ieD5ewsGTc7IVqZIBbFzYz5y72kB8YjkqwtJqdaDLOAJwKu3MCuiexLJuIa96GWneE8tzOrRV5i7GvxW_T9KoNABVKvlYwjmUpc_UtyJMOSEcre24gWcON9EGUIl0XeTLuJp9hodujRFPDjYY1svQ0cTYkH98TpQhPrNZGRmjucgn4Bw",
    "user": {
      "id": 1,
      "name": "ashar ahmed",
      "email": "moizjelani08@gmail.com",
      "phone": "+966541231231",
      "email_verified_at": null,
      "type": "customer",
      "provider_name": null,
      "provider_id": null,
      "social_login": 0,
      "image": null,
      "created_at": "2026-03-24T14:26:41.000000Z",
      "updated_at": "2026-03-24T14:26:41.000000Z",
      "role": "customer"
    }
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                  | Type    | Required | Restrictions | Title | description |
| --------------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status              | string  | true     | none         |       | none        |
| » code                | integer | true     | none         |       | none        |
| » message             | string  | true     | none         |       | none        |
| » data                | object  | true     | none         |       | none        |
| »» token              | string  | true     | none         |       | none        |
| »» user               | object  | true     | none         |       | none        |
| »»» id                | integer | true     | none         |       | none        |
| »»» name              | string  | true     | none         |       | none        |
| »»» email             | string  | true     | none         |       | none        |
| »»» phone             | string  | true     | none         |       | none        |
| »»» email_verified_at | null    | true     | none         |       | none        |
| »»» type              | string  | true     | none         |       | none        |
| »»» provider_name     | null    | true     | none         |       | none        |
| »»» provider_id       | null    | true     | none         |       | none        |
| »»» social_login      | integer | true     | none         |       | none        |
| »»» image             | null    | true     | none         |       | none        |
| »»» created_at        | string  | true     | none         |       | none        |
| »»» updated_at        | string  | true     | none         |       | none        |
| »»» role              | string  | true     | none         |       | none        |

## POST logout

POST /logout

> Body Parameters

```yaml
{}
```

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| body   | body     | object | no       | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "logged out successfully",
  "data": null
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |
| » data    | null    | true     | none         |       | none        |

# Subscription plan

## POST subscribe plan

POST /subscription/subscribe

> Body Parameters

```yaml
plan_id: '1'
transaction_id: '12345678'
```

### Params

| Name             | Location | Type   | Required | Description                           |
| ---------------- | -------- | ------ | -------- | ------------------------------------- |
| Accept           | header   | string | yes      | none                                  |
| body             | body     | object | no       | none                                  |
| » plan_id        | body     | string | yes      | required and must be from plans table |
| » transaction_id | body     | string | no       | nullable and must be string           |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Subscription activated successfully",
  "data": {
    "user_id": 2,
    "subscription_plan_id": "1",
    "starts_at": "2026-04-01T13:02:37.000000Z",
    "ends_at": "2026-05-01T13:02:37.000000Z",
    "status": "active",
    "payment_transaction_id": null,
    "updated_at": "2026-04-01T13:02:37.000000Z",
    "created_at": "2026-04-01T13:02:37.000000Z",
    "id": 1
  }
}
```

> 422 Response

```json
{
  "status": "failed",
  "code": 422,
  "message": "The selected plan id is invalid."
}
```

### Responses

| HTTP Status Code | Meaning                                                                  | Description | Data schema |
| ---------------- | ------------------------------------------------------------------------ | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)                  | none        | Inline      |
| 422              | [Unprocessable Entity](https://tools.ietf.org/html/rfc2518#section-10.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                      | Type    | Required | Restrictions | Title | description |
| ------------------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status                  | string  | true     | none         |       | none        |
| » code                    | integer | true     | none         |       | none        |
| » message                 | string  | true     | none         |       | none        |
| » data                    | object  | true     | none         |       | none        |
| »» user_id                | integer | true     | none         |       | none        |
| »» subscription_plan_id   | string  | true     | none         |       | none        |
| »» starts_at              | string  | true     | none         |       | none        |
| »» ends_at                | string  | true     | none         |       | none        |
| »» status                 | string  | true     | none         |       | none        |
| »» payment_transaction_id | null    | true     | none         |       | none        |
| »» updated_at             | string  | true     | none         |       | none        |
| »» created_at             | string  | true     | none         |       | none        |
| »» id                     | integer | true     | none         |       | none        |

HTTP Status Code **422**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |

## GET get all subscription plans

GET /subscription/plans/all

> Body Parameters

```yaml
{}
```

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| body   | body     | object | no       | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Subscription plans retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Basic",
      "price": "5.00",
      "type": "monthly",
      "created_at": "2026-04-01T10:04:00.000000Z",
      "updated_at": "2026-04-01T10:05:51.000000Z"
    },
    {
      "id": 2,
      "name": "Standard",
      "price": "10.00",
      "type": "monthly",
      "created_at": "2026-04-01T10:04:01.000000Z",
      "updated_at": "2026-04-01T10:05:51.000000Z"
    },
    {
      "id": 3,
      "name": "Premium",
      "price": "15.00",
      "type": "monthly",
      "created_at": "2026-04-01T10:04:01.000000Z",
      "updated_at": "2026-04-01T10:05:51.000000Z"
    }
  ]
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name          | Type     | Required | Restrictions | Title | description |
| ------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status      | string   | true     | none         |       | none        |
| » code        | integer  | true     | none         |       | none        |
| » message     | string   | true     | none         |       | none        |
| » data        | [object] | true     | none         |       | none        |
| »» id         | integer  | true     | none         |       | none        |
| »» name       | string   | true     | none         |       | none        |
| »» price      | string   | true     | none         |       | none        |
| »» type       | string   | true     | none         |       | none        |
| »» created_at | string   | true     | none         |       | none        |
| »» updated_at | string   | true     | none         |       | none        |

# provider

## POST addOrUpdateDetails

POST /provider/details/addOrUpdate

> Body Parameters

```yaml
provider_type: ' band'
image: string
activity_type: ' music'
'instruments[0]': guitar
'instruments[1]': piano
bio: I am a professional musician with 5 years experience
city: Lahore
phone: '+966541234567'
email: asharjelani97@gmail.com
'social_links[0]': https://instagram.com/test
'social_links[1]': https://facebook.com/test
previous_work: Performed at multiple concerts and events
'attachments[0]': string
'attachments[1]': string
```

### Params

| Name              | Location | Type           | Required | Description                                                     |
| ----------------- | -------- | -------------- | -------- | --------------------------------------------------------------- |
| Accept            | header   | string         | yes      | none                                                            |
| body              | body     | object         | no       | none                                                            |
| » provider_type   | body     | string         | yes      | required, string and can only be individual,band,company        |
| » image           | body     | string(binary) | yes      | nullable and can only be image upto 2MB                         |
| » activity_type   | body     | string         | yes      | required, string and can only be music,dj,singer                |
| » instruments[0]  | body     | string         | yes      | required and must be array and have at least 1 index            |
| » instruments[1]  | body     | string         | yes      | none                                                            |
| » bio             | body     | string         | yes      | required and must be string                                     |
| » city            | body     | string         | yes      | required and must be string                                     |
| » phone           | body     | string         | yes      | required and must be string                                     |
| » email           | body     | string         | yes      | required and must be string                                     |
| » social_links[0] | body     | string         | yes      | nullable and must be array and have at least 1 index            |
| » social_links[1] | body     | string         | yes      | none                                                            |
| » previous_work   | body     | string         | yes      | nullable and must be string                                     |
| » attachments[0]  | body     | string(binary) | yes      | nullable and can only be file uptpo 20MB (image , video, audio) |
| » attachments[1]  | body     | string(binary) | yes      | none                                                            |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "user registered successfully",
  "data": {
    "id": 2,
    "name": "ashar ahmed",
    "email": "asharjelani97@gmail.com",
    "phone": "+966541231232",
    "email_verified_at": null,
    "type": "provider",
    "provider_name": null,
    "provider_id": null,
    "social_login": 0,
    "image": null,
    "created_at": "2026-03-25T14:00:01.000000Z",
    "updated_at": "2026-03-25T14:00:01.000000Z",
    "roles": [
      {
        "id": 2,
        "name": "provider",
        "guard_name": "web",
        "created_at": "2026-03-24T14:14:05.000000Z",
        "updated_at": "2026-03-24T14:14:05.000000Z",
        "pivot": {
          "model_type": "App\\Models\\User",
          "model_id": 2,
          "role_id": 2
        }
      }
    ],
    "user_detail": {
      "id": 1,
      "user_id": 2,
      "provider_type": "individual",
      "image": "http://beat-fan-backend-.test/storage/provider_images/1/1774447294_WhatsApp_Image_2025-12-17_at_6.31.50_PM_(2).jpeg",
      "activity_type": "music",
      "instruments": ["guitar", "piano"],
      "bio": "I am a professional musician with 5 years experience",
      "city": "Lahore",
      "phone": "+966541234567",
      "email": "moizjelani08@gmail.com",
      "social_links": [
        "https://instagram.com/test",
        "https://facebook.com/test"
      ],
      "previous_work": "Performed at multiple concerts and events",
      "created_at": "2026-03-25T14:01:34.000000Z",
      "updated_at": "2026-03-25T14:01:34.000000Z",
      "attachments": [
        {
          "id": 1,
          "user_detail_id": 1,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_attachments/1/1774447294_image_22.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-25T14:01:34.000000Z",
          "updated_at": "2026-03-25T14:01:34.000000Z"
        },
        {
          "id": 2,
          "user_detail_id": 1,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_attachments/1/1774447294_image_23.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-25T14:01:34.000000Z",
          "updated_at": "2026-03-25T14:01:34.000000Z"
        }
      ]
    }
  }
}
```

> 403 Response

```json
{
  "status": "failed",
  "code": 403,
  "message": "only provider can save or update provider detail",
  "data": null
}
```

### Responses

| HTTP Status Code | Meaning                                                        | Description | Data schema |
| ---------------- | -------------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)        | none        | Inline      |
| 403              | [Forbidden](https://tools.ietf.org/html/rfc7231#section-6.5.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                 | Type     | Required | Restrictions | Title | description |
| -------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status             | string   | true     | none         |       | none        |
| » code               | integer  | true     | none         |       | none        |
| » message            | string   | true     | none         |       | none        |
| » data               | object   | true     | none         |       | none        |
| »» id                | integer  | true     | none         |       | none        |
| »» name              | string   | true     | none         |       | none        |
| »» email             | string   | true     | none         |       | none        |
| »» phone             | string   | true     | none         |       | none        |
| »» email_verified_at | null     | true     | none         |       | none        |
| »» type              | string   | true     | none         |       | none        |
| »» provider_name     | null     | true     | none         |       | none        |
| »» provider_id       | null     | true     | none         |       | none        |
| »» social_login      | integer  | true     | none         |       | none        |
| »» image             | null     | true     | none         |       | none        |
| »» created_at        | string   | true     | none         |       | none        |
| »» updated_at        | string   | true     | none         |       | none        |
| »» roles             | [object] | true     | none         |       | none        |
| »»» id               | integer  | false    | none         |       | none        |
| »»» name             | string   | false    | none         |       | none        |
| »»» guard_name       | string   | false    | none         |       | none        |
| »»» created_at       | string   | false    | none         |       | none        |
| »»» updated_at       | string   | false    | none         |       | none        |
| »»» pivot            | object   | false    | none         |       | none        |
| »»»» model_type      | string   | true     | none         |       | none        |
| »»»» model_id        | integer  | true     | none         |       | none        |
| »»»» role_id         | integer  | true     | none         |       | none        |
| »» user_detail       | object   | true     | none         |       | none        |
| »»» id               | integer  | true     | none         |       | none        |
| »»» user_id          | integer  | true     | none         |       | none        |
| »»» provider_type    | string   | true     | none         |       | none        |
| »»» image            | string   | true     | none         |       | none        |
| »»» activity_type    | string   | true     | none         |       | none        |
| »»» instruments      | [string] | true     | none         |       | none        |
| »»» bio              | string   | true     | none         |       | none        |
| »»» city             | string   | true     | none         |       | none        |
| »»» phone            | string   | true     | none         |       | none        |
| »»» email            | string   | true     | none         |       | none        |
| »»» social_links     | [string] | true     | none         |       | none        |
| »»» previous_work    | string   | true     | none         |       | none        |
| »»» created_at       | string   | true     | none         |       | none        |
| »»» updated_at       | string   | true     | none         |       | none        |
| »»» attachments      | [object] | true     | none         |       | none        |
| »»»» id              | integer  | true     | none         |       | none        |
| »»»» user_detail_id  | integer  | true     | none         |       | none        |
| »»»» attachment_url  | string   | true     | none         |       | none        |
| »»»» attachment_type | string   | true     | none         |       | none        |
| »»»» created_at      | string   | true     | none         |       | none        |
| »»»» updated_at      | string   | true     | none         |       | none        |

HTTP Status Code **403**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |
| » data    | null    | true     | none         |       | none        |

## GET getProviderDetail ById

GET /provider/details/2

### Params

| Name   | Location | Type   | Required | Description              |
| ------ | -------- | ------ | -------- | ------------------------ |
| Accept | header   | string | yes      | none                     |
| lang   | header   | string | yes      | en or ar , default is en |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "user details retrieved successfully",
  "data": {
    "id": 2,
    "name": "ashar ahmed",
    "email": "asharjelani97@gmail.com",
    "phone": "+966541231232",
    "email_verified_at": null,
    "type": "provider",
    "provider_name": null,
    "provider_id": null,
    "social_login": 0,
    "image": null,
    "created_at": "2026-03-25T14:00:01.000000Z",
    "updated_at": "2026-03-25T14:00:01.000000Z",
    "user_detail": {
      "id": 1,
      "user_id": 2,
      "provider_type": "individual",
      "image": "http://beat-fan-backend-.test/storage/provider_images/1/1774447294_WhatsApp_Image_2025-12-17_at_6.31.50_PM_(2).jpeg",
      "activity_type": "music",
      "instruments": ["guitar", "piano"],
      "bio": "I am a professional musician with 5 years experience",
      "city": "Lahore",
      "phone": "+966541234567",
      "email": "moizjelani08@gmail.com",
      "social_links": [
        "https://instagram.com/test",
        "https://facebook.com/test"
      ],
      "previous_work": "Performed at multiple concerts and events",
      "created_at": "2026-03-25T14:01:34.000000Z",
      "updated_at": "2026-03-25T14:01:34.000000Z",
      "attachments": [
        {
          "id": 1,
          "user_detail_id": 1,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_attachments/1/1774447294_image_22.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-25T14:01:34.000000Z",
          "updated_at": "2026-03-25T14:01:34.000000Z"
        },
        {
          "id": 2,
          "user_detail_id": 1,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_attachments/1/1774447294_image_23.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-25T14:01:34.000000Z",
          "updated_at": "2026-03-25T14:01:34.000000Z"
        }
      ]
    }
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                 | Type     | Required | Restrictions | Title | description |
| -------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status             | string   | true     | none         |       | none        |
| » code               | integer  | true     | none         |       | none        |
| » message            | string   | true     | none         |       | none        |
| » data               | object   | true     | none         |       | none        |
| »» id                | integer  | true     | none         |       | none        |
| »» name              | string   | true     | none         |       | none        |
| »» email             | string   | true     | none         |       | none        |
| »» phone             | string   | true     | none         |       | none        |
| »» email_verified_at | null     | true     | none         |       | none        |
| »» type              | string   | true     | none         |       | none        |
| »» provider_name     | null     | true     | none         |       | none        |
| »» provider_id       | null     | true     | none         |       | none        |
| »» social_login      | integer  | true     | none         |       | none        |
| »» image             | null     | true     | none         |       | none        |
| »» created_at        | string   | true     | none         |       | none        |
| »» updated_at        | string   | true     | none         |       | none        |
| »» user_detail       | object   | true     | none         |       | none        |
| »»» id               | integer  | true     | none         |       | none        |
| »»» user_id          | integer  | true     | none         |       | none        |
| »»» provider_type    | string   | true     | none         |       | none        |
| »»» image            | string   | true     | none         |       | none        |
| »»» activity_type    | string   | true     | none         |       | none        |
| »»» instruments      | [string] | true     | none         |       | none        |
| »»» bio              | string   | true     | none         |       | none        |
| »»» city             | string   | true     | none         |       | none        |
| »»» phone            | string   | true     | none         |       | none        |
| »»» email            | string   | true     | none         |       | none        |
| »»» social_links     | [string] | true     | none         |       | none        |
| »»» previous_work    | string   | true     | none         |       | none        |
| »»» created_at       | string   | true     | none         |       | none        |
| »»» updated_at       | string   | true     | none         |       | none        |
| »»» attachments      | [object] | true     | none         |       | none        |
| »»»» id              | integer  | true     | none         |       | none        |
| »»»» user_detail_id  | integer  | true     | none         |       | none        |
| »»»» attachment_url  | string   | true     | none         |       | none        |
| »»»» attachment_type | string   | true     | none         |       | none        |
| »»»» created_at      | string   | true     | none         |       | none        |
| »»»» updated_at      | string   | true     | none         |       | none        |

## GET getAllProviders

GET /provider/all

### Params

| Name       | Location | Type   | Required | Description                 |
| ---------- | -------- | ------ | -------- | --------------------------- |
| activity   | query    | string | no       | nullable and must be string |
| instrument | query    | string | no       | nullable and must be string |
| location   | query    | string | yes      | nullable and must be string |
| Accept     | header   | string | yes      | none                        |
| lang       | header   | string | yes      | none                        |

> Response Examples

> 200 Response

```json
{
  "data": [
    {
      "id": 2,
      "name": "ashar ahmed",
      "email": "asharjelani97@gmail.com",
      "type": "provider",
      "user_detail": {
        "id": 1,
        "user_id": 2,
        "city": "Lahore",
        "provider_type": "band",
        "activity_type": "music",
        "image": "http://beat-fan-backend-.test/storage/provider_images/1/1774509146_WhatsApp_Image_2025-12-17_at_6.31.50_PM_(2).jpeg",
        "instruments": ["guitar", "piano"]
      }
    }
  ],
  "links": {
    "first": "http://beat-fan-backend-.test/api/provider/all?page=1",
    "last": "http://beat-fan-backend-.test/api/provider/all?page=1",
    "prev": null,
    "next": null
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 1,
    "links": [
      {
        "url": null,
        "label": "&laquo; Previous",
        "page": null,
        "active": false
      },
      {
        "url": "http://beat-fan-backend-.test/api/provider/all?page=1",
        "label": "1",
        "page": 1,
        "active": true
      },
      {
        "url": null,
        "label": "Next &raquo;",
        "page": null,
        "active": false
      }
    ],
    "path": "http://beat-fan-backend-.test/api/provider/all",
    "per_page": 10,
    "to": 1,
    "total": 1
  },
  "status": "success",
  "code": 200,
  "message": "providers retrieved successfully"
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name              | Type         | Required | Restrictions | Title | description |
| ----------------- | ------------ | -------- | ------------ | ----- | ----------- |
| » data            | [object]     | true     | none         |       | none        |
| »» id             | integer      | false    | none         |       | none        |
| »» name           | string       | false    | none         |       | none        |
| »» email          | string       | false    | none         |       | none        |
| »» type           | string       | false    | none         |       | none        |
| »» user_detail    | object       | false    | none         |       | none        |
| »»» id            | integer      | true     | none         |       | none        |
| »»» user_id       | integer      | true     | none         |       | none        |
| »»» city          | string       | true     | none         |       | none        |
| »»» provider_type | string       | true     | none         |       | none        |
| »»» activity_type | string       | true     | none         |       | none        |
| »»» image         | string       | true     | none         |       | none        |
| »»» instruments   | [string]     | true     | none         |       | none        |
| » links           | object       | true     | none         |       | none        |
| »» first          | string       | true     | none         |       | none        |
| »» last           | string       | true     | none         |       | none        |
| »» prev           | null         | true     | none         |       | none        |
| »» next           | null         | true     | none         |       | none        |
| » meta            | object       | true     | none         |       | none        |
| »» current_page   | integer      | true     | none         |       | none        |
| »» from           | integer      | true     | none         |       | none        |
| »» last_page      | integer      | true     | none         |       | none        |
| »» links          | [object]     | true     | none         |       | none        |
| »»» url           | string¦null  | true     | none         |       | none        |
| »»» label         | string       | true     | none         |       | none        |
| »»» page          | integer¦null | true     | none         |       | none        |
| »»» active        | boolean      | true     | none         |       | none        |
| »» path           | string       | true     | none         |       | none        |
| »» per_page       | integer      | true     | none         |       | none        |
| »» to             | integer      | true     | none         |       | none        |
| »» total          | integer      | true     | none         |       | none        |
| » status          | string       | true     | none         |       | none        |
| » code            | integer      | true     | none         |       | none        |
| » message         | string       | true     | none         |       | none        |

# provider/services

## POST addOrUpdateService

POST /provider/service/addOrUpdate

> Body Parameters

```yaml
provider_service_id: '4'
status: active
title: band
category_id: '1'
latitude: '40.689'
longitude: '74.0445'
starting_price: '400'
description: Lorem Ipsum is simply dummy text of the printing and typesetting
  industry. Lorem Ipsum has been the industry's standard dummy text ever since
  the 1500s, when an unknown printer took a galley of type and scrambled it to
  make a type specimen book. It has survived not only five centuries, but also
  the leap into electronic typesetting, remaining essentially unchanged. It was
  popularised in the 1960s with the release of Letraset sheets containing Lorem
  Ipsum passages, and more recently with desktop publishing software like Aldus
  PageMaker including versions of Lorem Ipsum.
'services[0]': wedding
'services[1]': concert
'attachments[0]': string
'attachments[1]': string
```

### Params

| Name                  | Location | Type           | Required | Description                                                         |
| --------------------- | -------- | -------------- | -------- | ------------------------------------------------------------------- |
| Accept                | header   | string         | yes      | none                                                                |
| body                  | body     | object         | no       | none                                                                |
| » provider_service_id | body     | string         | no       | nullable and must be from provider_services table (for update case) |
| » status              | body     | string         | yes      | required, string and can only be active, inactive                   |
| » title               | body     | string         | yes      | required and can only be string                                     |
| » category_id         | body     | string         | yes      | required and must be from categories table                          |
| » latitude            | body     | string         | yes      | required, numemric and between -90 to 90                            |
| » longitude           | body     | string         | yes      | required, numemric and between -180 to 180                          |
| » starting_price      | body     | string         | yes      | required, numemric and min 0                                        |
| » description         | body     | string         | yes      | required and can only be string                                     |
| » services[0]         | body     | string         | yes      | required and must be array and must have 1 index                    |
| » services[1]         | body     | string         | yes      | none                                                                |
| » attachments[0]      | body     | string(binary) | yes      | nullable and can only be file uptpo 20MB (image , video, audio)     |
| » attachments[1]      | body     | string(binary) | yes      | none                                                                |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "provider service added successfully",
  "data": {
    "id": 4,
    "added_by": 2,
    "status": "active",
    "title": "music",
    "latitude": "40.689",
    "longitude": "74.0445",
    "starting_price": "400",
    "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    "services": ["wedding", "concert"],
    "created_at": "2026-03-31T10:16:36.000000Z",
    "updated_at": "2026-03-31T10:22:59.000000Z",
    "category_id": "1",
    "attachments": [
      {
        "id": 15,
        "provider_service_id": 4,
        "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/4/1774952579_suzuki-swift-front-medium-view-981987.jpg",
        "attachment_type": "image/jpeg",
        "created_at": "2026-03-31T10:22:59.000000Z",
        "updated_at": "2026-03-31T10:22:59.000000Z"
      },
      {
        "id": 16,
        "provider_service_id": 4,
        "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/4/1774952579_image_23.jpg",
        "attachment_type": "image/jpeg",
        "created_at": "2026-03-31T10:22:59.000000Z",
        "updated_at": "2026-03-31T10:22:59.000000Z"
      }
    ],
    "category_relation": {
      "id": 1,
      "name": "Artists",
      "status": "active",
      "created_at": "2026-03-31T09:54:40.000000Z",
      "updated_at": "2026-03-31T09:54:40.000000Z"
    }
  }
}
```

> 422 Response

```json
{
  "status": "failed",
  "code": 422,
  "message": "The selected provider service id is invalid."
}
```

### Responses

| HTTP Status Code | Meaning                                                                  | Description | Data schema |
| ---------------- | ------------------------------------------------------------------------ | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)                  | none        | Inline      |
| 422              | [Unprocessable Entity](https://tools.ietf.org/html/rfc2518#section-10.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                    | Type     | Required | Restrictions | Title | description |
| ----------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status                | string   | true     | none         |       | none        |
| » code                  | integer  | true     | none         |       | none        |
| » message               | string   | true     | none         |       | none        |
| » data                  | object   | true     | none         |       | none        |
| »» id                   | integer  | true     | none         |       | none        |
| »» added_by             | integer  | true     | none         |       | none        |
| »» status               | string   | true     | none         |       | none        |
| »» title                | string   | true     | none         |       | none        |
| »» latitude             | string   | true     | none         |       | none        |
| »» longitude            | string   | true     | none         |       | none        |
| »» starting_price       | string   | true     | none         |       | none        |
| »» description          | string   | true     | none         |       | none        |
| »» services             | [string] | true     | none         |       | none        |
| »» created_at           | string   | true     | none         |       | none        |
| »» updated_at           | string   | true     | none         |       | none        |
| »» category_id          | string   | true     | none         |       | none        |
| »» attachments          | [object] | true     | none         |       | none        |
| »»» id                  | integer  | true     | none         |       | none        |
| »»» provider_service_id | integer  | true     | none         |       | none        |
| »»» attachment_url      | string   | true     | none         |       | none        |
| »»» attachment_type     | string   | true     | none         |       | none        |
| »»» created_at          | string   | true     | none         |       | none        |
| »»» updated_at          | string   | true     | none         |       | none        |
| »» category_relation    | object   | true     | none         |       | none        |
| »»» id                  | integer  | true     | none         |       | none        |
| »»» name                | string   | true     | none         |       | none        |
| »»» status              | string   | true     | none         |       | none        |
| »»» created_at          | string   | true     | none         |       | none        |
| »»» updated_at          | string   | true     | none         |       | none        |

HTTP Status Code **422**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |

## POST updateProviderService Status

POST /provider/service/status/update

> Body Parameters

```yaml
id: '4'
status: active
```

### Params

| Name     | Location | Type   | Required | Description                                       |
| -------- | -------- | ------ | -------- | ------------------------------------------------- |
| Accept   | header   | string | yes      | none                                              |
| body     | body     | object | no       | none                                              |
| » id     | body     | string | yes      | required and must be from provider_services table |
| » status | body     | string | yes      | required and can be active or inactive            |

> Response Examples

> 422 Response

```json
{
  "status": "failed",
  "code": 422,
  "message": ["The id field is required."]
}
```

### Responses

| HTTP Status Code | Meaning                                                                  | Description | Data schema |
| ---------------- | ------------------------------------------------------------------------ | ----------- | ----------- |
| 422              | [Unprocessable Entity](https://tools.ietf.org/html/rfc2518#section-10.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **422**

| Name      | Type     | Required | Restrictions | Title | description |
| --------- | -------- | -------- | ------------ | ----- | ----------- |
| » status  | string   | true     | none         |       | none        |
| » code    | integer  | true     | none         |       | none        |
| » message | [string] | true     | none         |       | none        |

## DELETE deleteProviderServiceById

DELETE /provider/service/2

### Params

| Name   | Location | Type   | Required | Description              |
| ------ | -------- | ------ | -------- | ------------------------ |
| Accept | header   | string | yes      | none                     |
| lang   | header   | string | yes      | en or ar , default is en |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Provider service deleted successfully"
}
```

> 403 Response

```json
{
  "status": "failed",
  "code": 403,
  "message": "You are not authorized to delete this provider service"
}
```

> 422 Response

```json
{
  "status": "failed",
  "code": 422,
  "message": ["The selected id is invalid."]
}
```

### Responses

| HTTP Status Code | Meaning                                                                  | Description | Data schema |
| ---------------- | ------------------------------------------------------------------------ | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)                  | none        | Inline      |
| 403              | [Forbidden](https://tools.ietf.org/html/rfc7231#section-6.5.3)           | none        | Inline      |
| 422              | [Unprocessable Entity](https://tools.ietf.org/html/rfc2518#section-10.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |

HTTP Status Code **403**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |

HTTP Status Code **422**

| Name      | Type     | Required | Restrictions | Title | description |
| --------- | -------- | -------- | ------------ | ----- | ----------- |
| » status  | string   | true     | none         |       | none        |
| » code    | integer  | true     | none         |       | none        |
| » message | [string] | true     | none         |       | none        |

## GET getAllProviderSevices

GET /provider/service/all

### Params

| Name     | Location | Type   | Required | Description                                   |
| -------- | -------- | ------ | -------- | --------------------------------------------- |
| status   | query    | string | no       | nullable and can be status or inactive        |
| category | query    | string | no       | nullable and must be id from categories table |
| search   | query    | string | no       | nullable and must be string                   |
| Accept   | header   | string | yes      | none                                          |
| lang     | header   | string | yes      | none                                          |

> Response Examples

> 200 Response

```json
{
  "data": [
    {
      "id": 4,
      "title": "music",
      "added_by": 2,
      "status": "active",
      "category_id": 1,
      "category_name": "Artists",
      "attachments": [
        {
          "id": 15,
          "provider_service_id": 4,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/4/1774952579_suzuki-swift-front-medium-view-981987.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-31T10:22:59.000000Z",
          "updated_at": "2026-03-31T10:22:59.000000Z"
        },
        {
          "id": 16,
          "provider_service_id": 4,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/4/1774952579_image_23.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-31T10:22:59.000000Z",
          "updated_at": "2026-03-31T10:22:59.000000Z"
        }
      ]
    },
    {
      "id": 5,
      "title": "band",
      "added_by": 2,
      "status": "active",
      "category_id": 1,
      "category_name": "Artists",
      "attachments": [
        {
          "id": 17,
          "provider_service_id": 5,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/5/1774952622_suzuki-swift-front-medium-view-981987.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-31T10:23:42.000000Z",
          "updated_at": "2026-03-31T10:23:42.000000Z"
        },
        {
          "id": 18,
          "provider_service_id": 5,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/5/1774952622_image_23.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-31T10:23:42.000000Z",
          "updated_at": "2026-03-31T10:23:42.000000Z"
        }
      ]
    }
  ],
  "links": {
    "first": "http://beat-fan-backend-.test/api/provider/service/all?page=1",
    "last": "http://beat-fan-backend-.test/api/provider/service/all?page=1",
    "prev": null,
    "next": null
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 1,
    "links": [
      {
        "url": null,
        "label": "&laquo; Previous",
        "page": null,
        "active": false
      },
      {
        "url": "http://beat-fan-backend-.test/api/provider/service/all?page=1",
        "label": "1",
        "page": 1,
        "active": true
      },
      {
        "url": null,
        "label": "Next &raquo;",
        "page": null,
        "active": false
      }
    ],
    "path": "http://beat-fan-backend-.test/api/provider/service/all",
    "per_page": 10,
    "to": 2,
    "total": 2
  },
  "status": "success",
  "code": 200,
  "message": "provider services retrieved successfully"
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                    | Type         | Required | Restrictions | Title | description |
| ----------------------- | ------------ | -------- | ------------ | ----- | ----------- |
| » data                  | [object]     | true     | none         |       | none        |
| »» id                   | integer      | true     | none         |       | none        |
| »» title                | string       | true     | none         |       | none        |
| »» added_by             | integer      | true     | none         |       | none        |
| »» status               | string       | true     | none         |       | none        |
| »» category_id          | integer      | true     | none         |       | none        |
| »» category_name        | string       | true     | none         |       | none        |
| »» attachments          | [object]     | true     | none         |       | none        |
| »»» id                  | integer      | true     | none         |       | none        |
| »»» provider_service_id | integer      | true     | none         |       | none        |
| »»» attachment_url      | string       | true     | none         |       | none        |
| »»» attachment_type     | string       | true     | none         |       | none        |
| »»» created_at          | string       | true     | none         |       | none        |
| »»» updated_at          | string       | true     | none         |       | none        |
| » links                 | object       | true     | none         |       | none        |
| »» first                | string       | true     | none         |       | none        |
| »» last                 | string       | true     | none         |       | none        |
| »» prev                 | null         | true     | none         |       | none        |
| »» next                 | null         | true     | none         |       | none        |
| » meta                  | object       | true     | none         |       | none        |
| »» current_page         | integer      | true     | none         |       | none        |
| »» from                 | integer      | true     | none         |       | none        |
| »» last_page            | integer      | true     | none         |       | none        |
| »» links                | [object]     | true     | none         |       | none        |
| »»» url                 | string¦null  | true     | none         |       | none        |
| »»» label               | string       | true     | none         |       | none        |
| »»» page                | integer¦null | true     | none         |       | none        |
| »»» active              | boolean      | true     | none         |       | none        |
| »» path                 | string       | true     | none         |       | none        |
| »» per_page             | integer      | true     | none         |       | none        |
| »» to                   | integer      | true     | none         |       | none        |
| »» total                | integer      | true     | none         |       | none        |
| » status                | string       | true     | none         |       | none        |
| » code                  | integer      | true     | none         |       | none        |
| » message               | string       | true     | none         |       | none        |

## GET getAllCategories

GET /categories/all

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| lang   | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Categories retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Artists",
      "status": "active",
      "created_at": "2026-03-31T09:54:40.000000Z",
      "updated_at": "2026-03-31T09:54:40.000000Z"
    },
    {
      "id": 2,
      "name": "Band",
      "status": "inactive",
      "created_at": "2026-03-31T09:54:40.000000Z",
      "updated_at": "2026-03-31T09:54:40.000000Z"
    },
    {
      "id": 3,
      "name": "DJ",
      "status": "active",
      "created_at": "2026-03-31T09:54:40.000000Z",
      "updated_at": "2026-03-31T09:54:40.000000Z"
    },
    {
      "id": 4,
      "name": "Agency",
      "status": "active",
      "created_at": "2026-03-31T09:54:40.000000Z",
      "updated_at": "2026-03-31T09:54:40.000000Z"
    }
  ]
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name          | Type     | Required | Restrictions | Title | description |
| ------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status      | string   | true     | none         |       | none        |
| » code        | integer  | true     | none         |       | none        |
| » message     | string   | true     | none         |       | none        |
| » data        | [object] | true     | none         |       | none        |
| »» id         | integer  | true     | none         |       | none        |
| »» name       | string   | true     | none         |       | none        |
| »» status     | string   | true     | none         |       | none        |
| »» created_at | string   | true     | none         |       | none        |
| »» updated_at | string   | true     | none         |       | none        |

# customer/services

## GET getProviderServiceById

GET /provider/service/5

### Params

| Name     | Location | Type   | Required | Description              |
| -------- | -------- | ------ | -------- | ------------------------ |
| customer | query    | string | yes      | for customer side        |
| Accept   | header   | string | yes      | none                     |
| lang     | header   | string | yes      | en or ar , default is en |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "provider service retrieved successfully",
  "data": {
    "id": 4,
    "added_by": 2,
    "status": "active",
    "category_id": 1,
    "title": "music",
    "latitude": "40.6890000",
    "longitude": "74.0445000",
    "starting_price": "400.00",
    "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    "services": ["wedding", "concert"],
    "provider_number": "+966541234567",
    "provider_email": "asharjelani97@gmail.com",
    "created_at": "2026-03-31T10:16:36.000000Z",
    "updated_at": "2026-03-31T13:54:43.000000Z",
    "attachments": [
      {
        "id": 15,
        "provider_service_id": 4,
        "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/4/1774952579_suzuki-swift-front-medium-view-981987.jpg",
        "attachment_type": "image/jpeg",
        "created_at": "2026-03-31T10:22:59.000000Z",
        "updated_at": "2026-03-31T10:22:59.000000Z"
      },
      {
        "id": 16,
        "provider_service_id": 4,
        "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/4/1774952579_image_23.jpg",
        "attachment_type": "image/jpeg",
        "created_at": "2026-03-31T10:22:59.000000Z",
        "updated_at": "2026-03-31T10:22:59.000000Z"
      }
    ],
    "category_relation": {
      "id": 1,
      "name": "Artists",
      "status": "active",
      "created_at": "2026-03-31T09:54:40.000000Z",
      "updated_at": "2026-03-31T09:54:40.000000Z"
    },
    "overall_rating": 5,
    "reviews_count": 1,
    "reviews": [
      {
        "id": 1,
        "rating": 5,
        "created_at": "2026-04-06T09:05:02.000000Z",
        "updated_at": "2026-04-06T09:05:02.000000Z",
        "user_id": 1,
        "user_name": "ashar ahmed",
        "user_image": null
      }
    ]
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                    | Type     | Required | Restrictions | Title | description |
| ----------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status                | string   | true     | none         |       | none        |
| » code                  | integer  | true     | none         |       | none        |
| » message               | string   | true     | none         |       | none        |
| » data                  | object   | true     | none         |       | none        |
| »» id                   | integer  | true     | none         |       | none        |
| »» added_by             | integer  | true     | none         |       | none        |
| »» status               | string   | true     | none         |       | none        |
| »» category_id          | integer  | true     | none         |       | none        |
| »» title                | string   | true     | none         |       | none        |
| »» latitude             | string   | true     | none         |       | none        |
| »» longitude            | string   | true     | none         |       | none        |
| »» starting_price       | string   | true     | none         |       | none        |
| »» description          | string   | true     | none         |       | none        |
| »» services             | [string] | true     | none         |       | none        |
| »» provider_number      | string   | true     | none         |       | none        |
| »» provider_email       | string   | true     | none         |       | none        |
| »» created_at           | string   | true     | none         |       | none        |
| »» updated_at           | string   | true     | none         |       | none        |
| »» attachments          | [object] | true     | none         |       | none        |
| »»» id                  | integer  | true     | none         |       | none        |
| »»» provider_service_id | integer  | true     | none         |       | none        |
| »»» attachment_url      | string   | true     | none         |       | none        |
| »»» attachment_type     | string   | true     | none         |       | none        |
| »»» created_at          | string   | true     | none         |       | none        |
| »»» updated_at          | string   | true     | none         |       | none        |
| »» category_relation    | object   | true     | none         |       | none        |
| »»» id                  | integer  | true     | none         |       | none        |
| »»» name                | string   | true     | none         |       | none        |
| »»» status              | string   | true     | none         |       | none        |
| »»» created_at          | string   | true     | none         |       | none        |
| »»» updated_at          | string   | true     | none         |       | none        |
| »» overall_rating       | integer  | true     | none         |       | none        |
| »» reviews_count        | integer  | true     | none         |       | none        |
| »» reviews              | [object] | true     | none         |       | none        |
| »»» id                  | integer  | false    | none         |       | none        |
| »»» rating              | integer  | false    | none         |       | none        |
| »»» created_at          | string   | false    | none         |       | none        |
| »»» updated_at          | string   | false    | none         |       | none        |
| »»» user_id             | integer  | false    | none         |       | none        |
| »»» user_name           | string   | false    | none         |       | none        |
| »»» user_image          | null     | false    | none         |       | none        |

## GET getAllProviderSevices

GET /customer/services/all

### Params

| Name      | Location | Type   | Required | Description                  |
| --------- | -------- | ------ | -------- | ---------------------------- |
| latitude  | query    | string | no       | nullable and must be numeric |
| longitude | query    | string | no       | nullable and must be numeric |
| search    | query    | string | no       | nullable and must be string  |
| Accept    | header   | string | yes      | none                         |
| lang      | header   | string | yes      | none                         |

> Response Examples

> 200 Response

```json
{
  "data": [
    {
      "id": 4,
      "title": "music",
      "added_by": 2,
      "status": "active",
      "latitude": "40.6890000",
      "longitude": "74.0445000",
      "services": ["wedding", "concert"],
      "category_id": 1,
      "category_name": "Artists",
      "attachments": [
        {
          "id": 15,
          "provider_service_id": 4,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/4/1774952579_suzuki-swift-front-medium-view-981987.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-31T10:22:59.000000Z",
          "updated_at": "2026-03-31T10:22:59.000000Z"
        },
        {
          "id": 16,
          "provider_service_id": 4,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/4/1774952579_image_23.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-31T10:22:59.000000Z",
          "updated_at": "2026-03-31T10:22:59.000000Z"
        }
      ],
      "provider_type": "band",
      "instruments": ["guitar", "piano"],
      "is_favorited": false
    },
    {
      "id": 5,
      "title": "band",
      "added_by": 2,
      "status": "active",
      "latitude": "50.6890000",
      "longitude": "70.0445000",
      "services": ["wedding", "concert"],
      "category_id": 1,
      "category_name": "Artists",
      "attachments": [
        {
          "id": 17,
          "provider_service_id": 5,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/5/1774952622_suzuki-swift-front-medium-view-981987.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-31T10:23:42.000000Z",
          "updated_at": "2026-03-31T10:23:42.000000Z"
        },
        {
          "id": 18,
          "provider_service_id": 5,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/5/1774952622_image_23.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-31T10:23:42.000000Z",
          "updated_at": "2026-03-31T10:23:42.000000Z"
        }
      ],
      "provider_type": "band",
      "instruments": ["guitar", "piano"],
      "is_favorited": false
    }
  ],
  "links": {
    "first": "http://beat-fan-backend-.test/api/customer/services/all?page=1",
    "last": "http://beat-fan-backend-.test/api/customer/services/all?page=1",
    "prev": null,
    "next": null
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 1,
    "links": [
      {
        "url": null,
        "label": "&laquo; Previous",
        "page": null,
        "active": false
      },
      {
        "url": "http://beat-fan-backend-.test/api/customer/services/all?page=1",
        "label": "1",
        "page": 1,
        "active": true
      },
      {
        "url": null,
        "label": "Next &raquo;",
        "page": null,
        "active": false
      }
    ],
    "path": "http://beat-fan-backend-.test/api/customer/services/all",
    "per_page": 10,
    "to": 2,
    "total": 2
  },
  "status": "success",
  "code": 200,
  "message": "provider services retrieved successfully"
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                    | Type         | Required | Restrictions | Title | description |
| ----------------------- | ------------ | -------- | ------------ | ----- | ----------- |
| » data                  | [object]     | true     | none         |       | none        |
| »» id                   | integer      | true     | none         |       | none        |
| »» title                | string       | true     | none         |       | none        |
| »» added_by             | integer      | true     | none         |       | none        |
| »» status               | string       | true     | none         |       | none        |
| »» latitude             | string       | true     | none         |       | none        |
| »» longitude            | string       | true     | none         |       | none        |
| »» services             | [string]     | true     | none         |       | none        |
| »» category_id          | integer      | true     | none         |       | none        |
| »» category_name        | string       | true     | none         |       | none        |
| »» attachments          | [object]     | true     | none         |       | none        |
| »»» id                  | integer      | true     | none         |       | none        |
| »»» provider_service_id | integer      | true     | none         |       | none        |
| »»» attachment_url      | string       | true     | none         |       | none        |
| »»» attachment_type     | string       | true     | none         |       | none        |
| »»» created_at          | string       | true     | none         |       | none        |
| »»» updated_at          | string       | true     | none         |       | none        |
| »» provider_type        | string       | true     | none         |       | none        |
| »» instruments          | [string]     | true     | none         |       | none        |
| »» is_favorited         | boolean      | true     | none         |       | none        |
| » links                 | object       | true     | none         |       | none        |
| »» first                | string       | true     | none         |       | none        |
| »» last                 | string       | true     | none         |       | none        |
| »» prev                 | null         | true     | none         |       | none        |
| »» next                 | null         | true     | none         |       | none        |
| » meta                  | object       | true     | none         |       | none        |
| »» current_page         | integer      | true     | none         |       | none        |
| »» from                 | integer      | true     | none         |       | none        |
| »» last_page            | integer      | true     | none         |       | none        |
| »» links                | [object]     | true     | none         |       | none        |
| »»» url                 | string¦null  | true     | none         |       | none        |
| »»» label               | string       | true     | none         |       | none        |
| »»» page                | integer¦null | true     | none         |       | none        |
| »»» active              | boolean      | true     | none         |       | none        |
| »» path                 | string       | true     | none         |       | none        |
| »» per_page             | integer      | true     | none         |       | none        |
| »» to                   | integer      | true     | none         |       | none        |
| »» total                | integer      | true     | none         |       | none        |
| » status                | string       | true     | none         |       | none        |
| » code                  | integer      | true     | none         |       | none        |
| » message               | string       | true     | none         |       | none        |

## POST toggle favorite/unfavorite

POST /customer/provider-service/toggle-favorite/{id}

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| id     | path     | string | yes      | none        |
| Accept | header   | string | yes      | none        |
| lang   | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Removed from favorites",
  "is_favorited": false
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name           | Type    | Required | Restrictions | Title | description |
| -------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status       | string  | true     | none         |       | none        |
| » code         | integer | true     | none         |       | none        |
| » message      | string  | true     | none         |       | none        |
| » is_favorited | boolean | true     | none         |       | none        |

## POST add provider service rating

POST /customer/provider-service/review/add

> Body Parameters

```yaml
provider_service_id: '4'
rating: '5'
review: very good work
```

### Params

| Name                  | Location | Type   | Required | Description                                       |
| --------------------- | -------- | ------ | -------- | ------------------------------------------------- |
| Accept                | header   | string | yes      | none                                              |
| lang                  | header   | string | yes      | none                                              |
| body                  | body     | object | no       | none                                              |
| » provider_service_id | body     | string | yes      | required and must be from provider_services table |
| » rating              | body     | string | yes      | required and can only be integer from 1 to 5      |
| » review              | body     | string | yes      | nullable and must be string                       |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Review added successfully",
  "data": {
    "id": 1,
    "user_id": 1,
    "provider_service_id": 4,
    "review": "very good work",
    "rating": "5",
    "created_at": "2026-04-06T09:05:02.000000Z",
    "updated_at": "2026-04-06T10:09:49.000000Z"
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                   | Type    | Required | Restrictions | Title | description |
| ---------------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status               | string  | true     | none         |       | none        |
| » code                 | integer | true     | none         |       | none        |
| » message              | string  | true     | none         |       | none        |
| » data                 | object  | true     | none         |       | none        |
| »» id                  | integer | true     | none         |       | none        |
| »» user_id             | integer | true     | none         |       | none        |
| »» provider_service_id | integer | true     | none         |       | none        |
| »» review              | string  | true     | none         |       | none        |
| »» rating              | string  | true     | none         |       | none        |
| »» created_at          | string  | true     | none         |       | none        |
| »» updated_at          | string  | true     | none         |       | none        |

# customer/settings

## GET getAllFavoriteServices

GET /customer/favorite-services/all

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| lang   | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "data": [
    {
      "id": 4,
      "title": "music",
      "category_id": 1,
      "category_name": "Artists",
      "services": ["wedding", "concert"],
      "attachments": [
        {
          "id": 15,
          "provider_service_id": 4,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/4/1774952579_suzuki-swift-front-medium-view-981987.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-31T10:22:59.000000Z",
          "updated_at": "2026-03-31T10:22:59.000000Z"
        },
        {
          "id": 16,
          "provider_service_id": 4,
          "attachment_url": "http://beat-fan-backend-.test/storage/provider_service_attachments/4/1774952579_image_23.jpg",
          "attachment_type": "image/jpeg",
          "created_at": "2026-03-31T10:22:59.000000Z",
          "updated_at": "2026-03-31T10:22:59.000000Z"
        }
      ]
    }
  ],
  "links": {
    "first": "http://beat-fan-backend-.test/api/customer/favorite-services/all?page=1",
    "last": "http://beat-fan-backend-.test/api/customer/favorite-services/all?page=1",
    "prev": null,
    "next": null
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 1,
    "links": [
      {
        "url": null,
        "label": "&laquo; Previous",
        "page": null,
        "active": false
      },
      {
        "url": "http://beat-fan-backend-.test/api/customer/favorite-services/all?page=1",
        "label": "1",
        "page": 1,
        "active": true
      },
      {
        "url": null,
        "label": "Next &raquo;",
        "page": null,
        "active": false
      }
    ],
    "path": "http://beat-fan-backend-.test/api/customer/favorite-services/all",
    "per_page": 10,
    "to": 1,
    "total": 1
  },
  "status": "success",
  "code": 200,
  "message": "favorite provider services retrieved successfully"
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                    | Type         | Required | Restrictions | Title | description |
| ----------------------- | ------------ | -------- | ------------ | ----- | ----------- |
| » data                  | [object]     | true     | none         |       | none        |
| »» id                   | integer      | false    | none         |       | none        |
| »» title                | string       | false    | none         |       | none        |
| »» category_id          | integer      | false    | none         |       | none        |
| »» category_name        | string       | false    | none         |       | none        |
| »» services             | [string]     | false    | none         |       | none        |
| »» attachments          | [object]     | false    | none         |       | none        |
| »»» id                  | integer      | true     | none         |       | none        |
| »»» provider_service_id | integer      | true     | none         |       | none        |
| »»» attachment_url      | string       | true     | none         |       | none        |
| »»» attachment_type     | string       | true     | none         |       | none        |
| »»» created_at          | string       | true     | none         |       | none        |
| »»» updated_at          | string       | true     | none         |       | none        |
| » links                 | object       | true     | none         |       | none        |
| »» first                | string       | true     | none         |       | none        |
| »» last                 | string       | true     | none         |       | none        |
| »» prev                 | null         | true     | none         |       | none        |
| »» next                 | null         | true     | none         |       | none        |
| » meta                  | object       | true     | none         |       | none        |
| »» current_page         | integer      | true     | none         |       | none        |
| »» from                 | integer      | true     | none         |       | none        |
| »» last_page            | integer      | true     | none         |       | none        |
| »» links                | [object]     | true     | none         |       | none        |
| »»» url                 | string¦null  | true     | none         |       | none        |
| »»» label               | string       | true     | none         |       | none        |
| »»» page                | integer¦null | true     | none         |       | none        |
| »»» active              | boolean      | true     | none         |       | none        |
| »» path                 | string       | true     | none         |       | none        |
| »» per_page             | integer      | true     | none         |       | none        |
| »» to                   | integer      | true     | none         |       | none        |
| »» total                | integer      | true     | none         |       | none        |
| » status                | string       | true     | none         |       | none        |
| » code                  | integer      | true     | none         |       | none        |
| » message               | string       | true     | none         |       | none        |

# customer/ticket

## GET get Upcoming Ticket List

GET /ticket/upcoming/all

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| lang   | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "upcoming tickets retrieved successfully",
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "title": "Above & Beyond #ABGT50",
        "event_datetime": "2026-04-13T18:45:00.000000Z",
        "location": "Derby, UK",
        "latitude": "52.9380000",
        "longitude": "1.4970000",
        "tickets_count": 3,
        "attachments": [
          {
            "id": 1,
            "event_id": 1,
            "attachment_url": "http://beat-fan-backend-.test/storage/event_attachments/1/1775639297_testuser1.png",
            "attachment_type": "image/png",
            "created_at": "2026-04-08T09:08:17.000000Z",
            "updated_at": "2026-04-08T09:08:17.000000Z"
          }
        ]
      }
    ],
    "first_page_url": "http://beat-fan-backend-.test/api/ticket/upcoming/all?page=1",
    "from": 1,
    "last_page": 1,
    "last_page_url": "http://beat-fan-backend-.test/api/ticket/upcoming/all?page=1",
    "links": [
      {
        "url": null,
        "label": "&laquo; Previous",
        "page": null,
        "active": false
      },
      {
        "url": "http://beat-fan-backend-.test/api/ticket/upcoming/all?page=1",
        "label": "1",
        "page": 1,
        "active": true
      },
      {
        "url": null,
        "label": "Next &raquo;",
        "page": null,
        "active": false
      }
    ],
    "next_page_url": null,
    "path": "http://beat-fan-backend-.test/api/ticket/upcoming/all",
    "per_page": 10,
    "prev_page_url": null,
    "to": 1,
    "total": 1
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                 | Type         | Required | Restrictions | Title | description |
| -------------------- | ------------ | -------- | ------------ | ----- | ----------- |
| » status             | string       | true     | none         |       | none        |
| » code               | integer      | true     | none         |       | none        |
| » message            | string       | true     | none         |       | none        |
| » data               | object       | true     | none         |       | none        |
| »» current_page      | integer      | true     | none         |       | none        |
| »» data              | [object]     | true     | none         |       | none        |
| »»» id               | integer      | false    | none         |       | none        |
| »»» title            | string       | false    | none         |       | none        |
| »»» event_datetime   | string       | false    | none         |       | none        |
| »»» location         | string       | false    | none         |       | none        |
| »»» latitude         | string       | false    | none         |       | none        |
| »»» longitude        | string       | false    | none         |       | none        |
| »»» tickets_count    | integer      | false    | none         |       | none        |
| »»» attachments      | [object]     | false    | none         |       | none        |
| »»»» id              | integer      | false    | none         |       | none        |
| »»»» event_id        | integer      | false    | none         |       | none        |
| »»»» attachment_url  | string       | false    | none         |       | none        |
| »»»» attachment_type | string       | false    | none         |       | none        |
| »»»» created_at      | string       | false    | none         |       | none        |
| »»»» updated_at      | string       | false    | none         |       | none        |
| »» first_page_url    | string       | true     | none         |       | none        |
| »» from              | integer      | true     | none         |       | none        |
| »» last_page         | integer      | true     | none         |       | none        |
| »» last_page_url     | string       | true     | none         |       | none        |
| »» links             | [object]     | true     | none         |       | none        |
| »»» url              | string¦null  | true     | none         |       | none        |
| »»» label            | string       | true     | none         |       | none        |
| »»» page             | integer¦null | true     | none         |       | none        |
| »»» active           | boolean      | true     | none         |       | none        |
| »» next_page_url     | null         | true     | none         |       | none        |
| »» path              | string       | true     | none         |       | none        |
| »» per_page          | integer      | true     | none         |       | none        |
| »» prev_page_url     | null         | true     | none         |       | none        |
| »» to                | integer      | true     | none         |       | none        |
| »» total             | integer      | true     | none         |       | none        |

## GET get event tickets

GET /ticket/upcoming/{eventId}/all

### Params

| Name    | Location | Type   | Required | Description                           |
| ------- | -------- | ------ | -------- | ------------------------------------- |
| eventId | path     | string | yes      | reqired and must be from events table |
| Accept  | header   | string | yes      | none                                  |
| lang    | header   | string | yes      | none                                  |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "event tickets retrieved successfully",
  "data": [
    {
      "id": 1,
      "ticket_id": "TKT-A9XK2P1Q",
      "seat": "G1",
      "row": "R1C1",
      "ticket_type": "Genral",
      "price": "50.00",
      "event": {
        "title": "Above & Beyond #ABGT50",
        "event_datetime": "2026-04-13T18:45:00.000000Z",
        "location": "Derby, UK",
        "latitude": "52.9380000",
        "longitude": "1.4970000"
      },
      "qr_code": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZmZmZiIvPjxnIHRyYW5zZm9ybT0ic2NhbGUoOS41MjQpIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLDApIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05IDBMOSAyTDggMkw4IDNMOSAzTDkgNEwxMCA0TDEwIDVMMTEgNUwxMSA0TDEyIDRMMTIgN0wxMSA3TDExIDZMMTAgNkwxMCA3TDkgN0w5IDZMOCA2TDggOEw0IDhMNCA5TDMgOUwzIDhMMCA4TDAgMTFMMyAxMUwzIDEyTDAgMTJMMCAxM0wzIDEzTDMgMTJMNSAxMkw1IDEzTDggMTNMOCAxN0wxMCAxN0wxMCAxOEwxMSAxOEwxMSAxN0wxMiAxN0wxMiAxNkwxNCAxNkwxNCAxOEwxNiAxOEwxNiAyMEwxNSAyMEwxNSAxOUwxNCAxOUwxNCAyMUwxNiAyMUwxNiAyMEwxNyAyMEwxNyAxOEwxOCAxOEwxOCAxNkwxNyAxNkwxNyAxOEwxNiAxOEwxNiAxN0wxNSAxN0wxNSAxNkwxNiAxNkwxNiAxNUwxNyAxNUwxNyAxMkwxOCAxMkwxOCAxM0wxOSAxM0wxOSAxMkwyMCAxMkwyMCAxM0wyMSAxM0wyMSAxMUwyMCAxMUwyMCAxMEwxOSAxMEwxOSA4TDE4IDhMMTggOUwxNyA5TDE3IDEwTDE2IDEwTDE2IDlMMTUgOUwxNSA4TDEzIDhMMTMgNEwxMiA0TDEyIDNMMTMgM0wxMyAyTDEyIDJMMTIgMUwxMyAxTDEzIDBMMTEgMEwxMSAxTDEwIDFMMTAgMFpNMTAgMkwxMCA0TDExIDRMMTEgMlpNMTAgN0wxMCA4TDExIDhMMTEgN1pNMTIgOEwxMiA5TDkgOUw5IDE2TDEwIDE2TDEwIDE3TDExIDE3TDExIDE1TDEwIDE1TDEwIDEzTDEyIDEzTDEyIDE1TDE0IDE1TDE0IDE2TDE1IDE2TDE1IDE1TDE0IDE1TDE0IDE0TDE2IDE0TDE2IDEwTDE1IDEwTDE1IDEyTDE0IDEyTDE0IDEwTDEzIDEwTDEzIDhaTTEgOUwxIDEwTDMgMTBMMyA5Wk00IDlMNCAxMEw1IDEwTDUgMTJMNyAxMkw3IDExTDYgMTFMNiAxMEw4IDEwTDggOVpNMTAgMTBMMTAgMTFMMTEgMTFMMTEgMTBaTTEyIDEwTDEyIDExTDEzIDExTDEzIDEwWk0xNyAxMEwxNyAxMUwxOSAxMUwxOSAxMFpNMTIgMTJMMTIgMTNMMTMgMTNMMTMgMTRMMTQgMTRMMTQgMTNMMTMgMTNMMTMgMTJaTTE4IDE0TDE4IDE1TDE5IDE1TDE5IDE4TDIwIDE4TDIwIDE5TDE4IDE5TDE4IDIwTDIwIDIwTDIwIDIxTDIxIDIxTDIxIDE4TDIwIDE4TDIwIDE3TDIxIDE3TDIxIDE0Wk04IDE4TDggMjFMMTAgMjFMMTAgMjBMMTEgMjBMMTEgMTlMOSAxOUw5IDE4Wk0xMiAxOEwxMiAxOUwxMyAxOUwxMyAxOFpNMTIgMjBMMTIgMjFMMTMgMjFMMTMgMjBaTTAgMEwwIDdMNyA3TDcgMFpNMSAxTDEgNkw2IDZMNiAxWk0yIDJMMiA1TDUgNUw1IDJaTTE0IDBMMTQgN0wyMSA3TDIxIDBaTTE1IDFMMTUgNkwyMCA2TDIwIDFaTTE2IDJMMTYgNUwxOSA1TDE5IDJaTTAgMTRMMCAyMUw3IDIxTDcgMTRaTTEgMTVMMSAyMEw2IDIwTDYgMTVaTTIgMTZMMiAxOUw1IDE5TDUgMTZaIiBmaWxsPSIjMDAwMDAwIi8+PC9nPjwvZz48L3N2Zz4K"
    },
    {
      "id": 2,
      "ticket_id": "TKT-A9XK2P1R",
      "seat": "V1",
      "row": "R3C1",
      "ticket_type": "VIP",
      "price": "100.00",
      "event": {
        "title": "Above & Beyond #ABGT50",
        "event_datetime": "2026-04-13T18:45:00.000000Z",
        "location": "Derby, UK",
        "latitude": "52.9380000",
        "longitude": "1.4970000"
      },
      "qr_code": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZmZmZiIvPjxnIHRyYW5zZm9ybT0ic2NhbGUoOS41MjQpIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLDApIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik04IDBMOCAxTDkgMUw5IDBaTTEwIDBMMTAgMkw4IDJMOCA1TDkgNUw5IDZMOCA2TDggN0w5IDdMOSA2TDEwIDZMMTAgN0wxMSA3TDExIDhMOCA4TDggOUw3IDlMNyA4TDYgOEw2IDlMNSA5TDUgMTBMNCAxMEw0IDExTDcgMTFMNyAxMkwyIDEyTDIgMTNMOCAxM0w4IDE0TDkgMTRMOSAxNUwxNCAxNUwxNCAxNEwxNSAxNEwxNSAxNkwxNCAxNkwxNCAxOUwxMyAxOUwxMyAxOEwxMiAxOEwxMiAxN0wxMyAxN0wxMyAxNkwxMiAxNkwxMiAxN0wxMSAxN0wxMSAxNkwxMCAxNkwxMCAxOEw5IDE4TDkgMTdMOCAxN0w4IDIxTDkgMjFMOSAyMEwxMCAyMEwxMCAyMUwxMSAyMUwxMSAxOEwxMiAxOEwxMiAxOUwxMyAxOUwxMyAyMUwxNCAyMUwxNCAxOUwxNSAxOUwxNSAyMUwxNiAyMUwxNiAyMEwxNyAyMEwxNyAxOUwxNiAxOUwxNiAxOEwxNyAxOEwxNyAxNkwxOCAxNkwxOCAxN0wxOSAxN0wxOSAxOEwyMCAxOEwyMCAxN0wyMSAxN0wyMSAxNUwyMCAxNUwyMCAxNkwxOSAxNkwxOSAxNUwxNyAxNUwxNyAxM0wxNiAxM0wxNiAxMUwxNSAxMUwxNSAxMEwxNiAxMEwxNiA5TDE5IDlMMTkgMTBMMTcgMTBMMTcgMTFMMTggMTFMMTggMTNMMTkgMTNMMTkgMTRMMjEgMTRMMjEgMTNMMTkgMTNMMTkgMTJMMjEgMTJMMjEgMTFMMjAgMTFMMjAgOUwyMSA5TDIxIDhMMjAgOEwyMCA5TDE5IDlMMTkgOEwxNiA4TDE2IDlMMTQgOUwxNCA4TDEzIDhMMTMgNUwxMiA1TDEyIDRMMTMgNEwxMyAzTDEyIDNMMTIgMUwxMyAxTDEzIDBaTTEwIDJMMTAgNEw5IDRMOSA1TDExIDVMMTEgNEwxMiA0TDEyIDNMMTEgM0wxMSAyWk0xMSA2TDExIDdMMTIgN0wxMiA2Wk0wIDhMMCA5TDIgOUwyIDEwTDAgMTBMMCAxMUwyIDExTDIgMTBMMyAxMEwzIDlMNCA5TDQgOFpNNiA5TDYgMTBMNyAxMEw3IDExTDggMTFMOCAxMEw5IDEwTDkgMTFMMTAgMTFMMTAgMTRMMTEgMTRMMTEgMTNMMTIgMTNMMTIgMTRMMTQgMTRMMTQgMTNMMTUgMTNMMTUgMTFMMTQgMTFMMTQgMTJMMTMgMTJMMTMgMTBMMTQgMTBMMTQgOUwxMyA5TDEzIDEwTDEyIDEwTDEyIDEyTDExIDEyTDExIDEwTDEwIDEwTDEwIDlMOCA5TDggMTBMNyAxMEw3IDlaTTggMTJMOCAxM0w5IDEzTDkgMTJaTTEyIDEyTDEyIDEzTDEzIDEzTDEzIDEyWk0xNiAxNUwxNiAxNkwxNSAxNkwxNSAxOEwxNiAxOEwxNiAxNkwxNyAxNkwxNyAxNVpNMTggMTlMMTggMjFMMjAgMjFMMjAgMjBMMTkgMjBMMTkgMTlaTTAgMEwwIDdMNyA3TDcgMFpNMSAxTDEgNkw2IDZMNiAxWk0yIDJMMiA1TDUgNUw1IDJaTTE0IDBMMTQgN0wyMSA3TDIxIDBaTTE1IDFMMTUgNkwyMCA2TDIwIDFaTTE2IDJMMTYgNUwxOSA1TDE5IDJaTTAgMTRMMCAyMUw3IDIxTDcgMTRaTTEgMTVMMSAyMEw2IDIwTDYgMTVaTTIgMTZMMiAxOUw1IDE5TDUgMTZaIiBmaWxsPSIjMDAwMDAwIi8+PC9nPjwvZz48L3N2Zz4K"
    },
    {
      "id": 3,
      "ticket_id": "TKT-A9XK2P1S",
      "seat": "G2",
      "row": "R1C2",
      "ticket_type": "Genral",
      "price": "50.00",
      "event": {
        "title": "Above & Beyond #ABGT50",
        "event_datetime": "2026-04-13T18:45:00.000000Z",
        "location": "Derby, UK",
        "latitude": "52.9380000",
        "longitude": "1.4970000"
      },
      "qr_code": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZmZmZiIvPjxnIHRyYW5zZm9ybT0ic2NhbGUoOS41MjQpIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLDApIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05IDBMOSAxTDggMUw4IDNMOSAzTDkgNEw4IDRMOCA4TDYgOEw2IDlMNyA5TDcgMTBMNiAxMEw2IDExTDkgMTFMOSA5TDEwIDlMMTAgMTFMMTEgMTFMMTEgMTJMOCAxMkw4IDE1TDkgMTVMOSAxN0w4IDE3TDggMThMOSAxOEw5IDE5TDggMTlMOCAyMUwxMCAyMUwxMCAxOUwxMSAxOUwxMSAxOEwxMiAxOEwxMiAxOUwxMyAxOUwxMyAyMEwxMSAyMEwxMSAyMUwxMyAyMUwxMyAyMEwxNSAyMEwxNSAyMUwxNiAyMUwxNiAyMEwxNSAyMEwxNSAxOUwxMyAxOUwxMyAxOEwxMiAxOEwxMiAxNkwxMyAxNkwxMyAxN0wxNSAxN0wxNSAxOEwxNiAxOEwxNiAxOUwxNyAxOUwxNyAxOEwxNiAxOEwxNiAxN0wxOCAxN0wxOCAxNkwxNiAxNkwxNiAxNUwxOSAxNUwxOSAxNkwyMCAxNkwyMCAxN0wxOSAxN0wxOSAxOEwyMCAxOEwyMCAyMEwyMSAyMEwyMSAxNUwyMCAxNUwyMCAxM0wyMSAxM0wyMSAxMkwyMCAxMkwyMCAxMUwxOCAxMUwxOCAxM0wxOSAxM0wxOSAxNEwxNSAxNEwxNSAxNkwxNCAxNkwxNCAxNUwxMSAxNUwxMSAxNEwxMiAxNEwxMiAxM0wxMyAxM0wxMyAxMkwxNSAxMkwxNSAxMEwxNiAxMEwxNiA5TDE3IDlMMTcgMTBMMTkgMTBMMTkgOUwyMCA5TDIwIDhMMTggOEwxOCA5TDE3IDlMMTcgOEwxNCA4TDE0IDlMMTMgOUwxMyAxMEwxMiAxMEwxMiAxMUwxMSAxMUwxMSA4TDEzIDhMMTMgNEwxMiA0TDEyIDNMMTMgM0wxMyAyTDEyIDJMMTIgMUwxMyAxTDEzIDBMMTEgMEwxMSAyTDEyIDJMMTIgM0wxMSAzTDExIDRMMTIgNEwxMiA1TDExIDVMMTEgNkwxMCA2TDEwIDdMOSA3TDkgNEwxMCA0TDEwIDBaTTExIDZMMTEgN0wxMiA3TDEyIDZaTTAgOEwwIDlMMiA5TDIgOFpNMyA4TDMgMTBMMSAxMEwxIDExTDAgMTFMMCAxMkwxIDEyTDEgMTNMMyAxM0wzIDExTDQgMTFMNCAxM0w3IDEzTDcgMTJMNSAxMkw1IDExTDQgMTFMNCAxMEw1IDEwTDUgOUw0IDlMNCA4Wk04IDhMOCA5TDkgOUw5IDhaTTEzIDEwTDEzIDExTDEyIDExTDEyIDEyTDExIDEyTDExIDEzTDEwIDEzTDEwIDE0TDkgMTRMOSAxNUwxMCAxNUwxMCAxNEwxMSAxNEwxMSAxM0wxMiAxM0wxMiAxMkwxMyAxMkwxMyAxMUwxNCAxMUwxNCAxMFpNMTYgMTFMMTYgMTNMMTcgMTNMMTcgMTFaTTE5IDEyTDE5IDEzTDIwIDEzTDIwIDEyWk0xMCAxNkwxMCAxN0w5IDE3TDkgMThMMTEgMThMMTEgMTZaTTE1IDE2TDE1IDE3TDE2IDE3TDE2IDE2Wk0xOCAxOUwxOCAyMEwxNyAyMEwxNyAyMUwxOCAyMUwxOCAyMEwxOSAyMEwxOSAxOVpNMCAwTDAgN0w3IDdMNyAwWk0xIDFMMSA2TDYgNkw2IDFaTTIgMkwyIDVMNSA1TDUgMlpNMTQgMEwxNCA3TDIxIDdMMjEgMFpNMTUgMUwxNSA2TDIwIDZMMjAgMVpNMTYgMkwxNiA1TDE5IDVMMTkgMlpNMCAxNEwwIDIxTDcgMjFMNyAxNFpNMSAxNUwxIDIwTDYgMjBMNiAxNVpNMiAxNkwyIDE5TDUgMTlMNSAxNloiIGZpbGw9IiMwMDAwMDAiLz48L2c+PC9nPjwvc3ZnPgo="
    },
    {
      "id": 4,
      "ticket_id": "TKT-A9XK2P1T",
      "seat": "V2",
      "row": "R3C2",
      "ticket_type": "VIP",
      "price": "100.00",
      "event": {
        "title": "Above & Beyond #ABGT50",
        "event_datetime": "2026-04-13T18:45:00.000000Z",
        "location": "Derby, UK",
        "latitude": "52.9380000",
        "longitude": "1.4970000"
      },
      "qr_code": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZmZmZiIvPjxnIHRyYW5zZm9ybT0ic2NhbGUoOS41MjQpIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLDApIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05IDBMOSAyTDggMkw4IDNMOSAzTDkgNEwxMCA0TDEwIDVMMTEgNUwxMSA0TDEyIDRMMTIgN0wxMSA3TDExIDZMMTAgNkwxMCA3TDkgN0w5IDZMOCA2TDggOEw0IDhMNCA5TDMgOUwzIDhMMCA4TDAgOUwyIDlMMiAxMEwxIDEwTDEgMTFMMiAxMUwyIDEzTDQgMTNMNCAxMkw2IDEyTDYgMTNMOCAxM0w4IDE3TDEwIDE3TDEwIDE5TDkgMTlMOSAxOEw4IDE4TDggMjFMOSAyMUw5IDIwTDEwIDIwTDEwIDE5TDExIDE5TDExIDE3TDEyIDE3TDEyIDE2TDE0IDE2TDE0IDE4TDE2IDE4TDE2IDIwTDE1IDIwTDE1IDE5TDE0IDE5TDE0IDIxTDE2IDIxTDE2IDIwTDE3IDIwTDE3IDE4TDE4IDE4TDE4IDE2TDE3IDE2TDE3IDE4TDE2IDE4TDE2IDE3TDE1IDE3TDE1IDE2TDE2IDE2TDE2IDE1TDE3IDE1TDE3IDEyTDE4IDEyTDE4IDEzTDE5IDEzTDE5IDEyTDIwIDEyTDIwIDEzTDIxIDEzTDIxIDExTDIwIDExTDIwIDEwTDE5IDEwTDE5IDhMMTggOEwxOCA5TDE3IDlMMTcgMTBMMTYgMTBMMTYgOUwxNSA5TDE1IDhMMTMgOEwxMyA0TDEyIDRMMTIgM0wxMyAzTDEzIDJMMTIgMkwxMiAxTDEzIDFMMTMgMEwxMSAwTDExIDFMMTAgMUwxMCAwWk0xMCAyTDEwIDRMMTEgNEwxMSAyWk0xMCA3TDEwIDhMMTEgOEwxMSA3Wk0xMiA4TDEyIDlMMTEgOUwxMSAxMkwxMCAxMkwxMCAxMUw4IDExTDggMTNMOSAxM0w5IDE0TDEwIDE0TDEwIDE1TDkgMTVMOSAxNkwxMSAxNkwxMSAxNEwxMCAxNEwxMCAxM0wxMiAxM0wxMiAxNUwxNCAxNUwxNCAxNkwxNSAxNkwxNSAxNUwxNCAxNUwxNCAxNEwxNiAxNEwxNiAxMEwxNSAxMEwxNSAxMUwxMiAxMUwxMiAxMEwxMyAxMEwxMyA4Wk00IDlMNCAxMUw1IDExTDUgOVpNNiA5TDYgMTBMOCAxMEw4IDlaTTE3IDEwTDE3IDExTDE5IDExTDE5IDEwWk02IDExTDYgMTJMNyAxMkw3IDExWk0wIDEyTDAgMTNMMSAxM0wxIDEyWk0xMiAxMkwxMiAxM0wxMyAxM0wxMyAxNEwxNCAxNEwxNCAxM0wxNSAxM0wxNSAxMkwxNCAxMkwxNCAxM0wxMyAxM0wxMyAxMlpNMTggMTRMMTggMTVMMTkgMTVMMTkgMThMMjAgMThMMjAgMTlMMTggMTlMMTggMjBMMjAgMjBMMjAgMjFMMjEgMjFMMjEgMThMMjAgMThMMjAgMTdMMjEgMTdMMjEgMTRaTTEyIDE4TDEyIDE5TDEzIDE5TDEzIDE4Wk0xMiAyMEwxMiAyMUwxMyAyMUwxMyAyMFpNMCAwTDAgN0w3IDdMNyAwWk0xIDFMMSA2TDYgNkw2IDFaTTIgMkwyIDVMNSA1TDUgMlpNMTQgMEwxNCA3TDIxIDdMMjEgMFpNMTUgMUwxNSA2TDIwIDZMMjAgMVpNMTYgMkwxNiA1TDE5IDVMMTkgMlpNMCAxNEwwIDIxTDcgMjFMNyAxNFpNMSAxNUwxIDIwTDYgMjBMNiAxNVpNMiAxNkwyIDE5TDUgMTlMNSAxNloiIGZpbGw9IiMwMDAwMDAiLz48L2c+PC9nPjwvc3ZnPgo="
    },
    {
      "id": 5,
      "ticket_id": "TKT-A9XK2P1U",
      "seat": "G3",
      "row": "R1C3",
      "ticket_type": "Genral",
      "price": "50.00",
      "event": {
        "title": "Above & Beyond #ABGT50",
        "event_datetime": "2026-04-13T18:45:00.000000Z",
        "location": "Derby, UK",
        "latitude": "52.9380000",
        "longitude": "1.4970000"
      },
      "qr_code": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZmZmZiIvPjxnIHRyYW5zZm9ybT0ic2NhbGUoOS41MjQpIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLDApIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05IDBMOSAyTDggMkw4IDNMOSAzTDkgNEwxMCA0TDEwIDVMMTEgNUwxMSA0TDEyIDRMMTIgN0wxMSA3TDExIDZMMTAgNkwxMCA3TDkgN0w5IDZMOCA2TDggOEw0IDhMNCAxMkwzIDEyTDMgMTFMMCAxMUwwIDEzTDIgMTNMMiAxMkwzIDEyTDMgMTNMNSAxM0w1IDEyTDYgMTJMNiAxM0w3IDEzTDcgMTJMNiAxMkw2IDExTDEwIDExTDEwIDEwTDExIDEwTDExIDlMMTIgOUwxMiA4TDEzIDhMMTMgMTBMMTIgMTBMMTIgMTFMMTUgMTFMMTUgMTBMMTYgMTBMMTYgMTRMMTQgMTRMMTQgMTNMMTMgMTNMMTMgMTJMMTIgMTJMMTIgMTNMMTEgMTNMMTEgMTVMOSAxNUw5IDE0TDEwIDE0TDEwIDEyTDkgMTJMOSAxM0w4IDEzTDggMTdMOSAxN0w5IDE4TDggMThMOCAyMUwxMSAyMUwxMSAyMEw5IDIwTDkgMTlMMTAgMTlMMTAgMThMMTEgMThMMTEgMTdMMTIgMTdMMTIgMTZMMTQgMTZMMTQgMThMMTYgMThMMTYgMjBMMTUgMjBMMTUgMTlMMTQgMTlMMTQgMjFMMTYgMjFMMTYgMjBMMTcgMjBMMTcgMThMMTggMThMMTggMTZMMTcgMTZMMTcgMThMMTYgMThMMTYgMTdMMTUgMTdMMTUgMTZMMTYgMTZMMTYgMTVMMTcgMTVMMTcgMTJMMTggMTJMMTggMTNMMTkgMTNMMTkgMTJMMjAgMTJMMjAgMTNMMjEgMTNMMjEgMTFMMjAgMTFMMjAgMTBMMTkgMTBMMTkgOEwxOCA4TDE4IDlMMTcgOUwxNyAxMEwxNiAxMEwxNiA5TDE1IDlMMTUgOEwxMyA4TDEzIDRMMTIgNEwxMiAzTDEzIDNMMTMgMkwxMiAyTDEyIDFMMTMgMUwxMyAwTDExIDBMMTEgMUwxMCAxTDEwIDBaTTEwIDJMMTAgNEwxMSA0TDExIDJaTTEwIDdMMTAgOEwxMSA4TDExIDdaTTAgOEwwIDEwTDIgMTBMMiA5TDMgOUwzIDhaTTYgOUw2IDEwTDcgMTBMNyA5Wk04IDlMOCAxMEw5IDEwTDkgOVpNMTcgMTBMMTcgMTFMMTkgMTFMMTkgMTBaTTEyIDEzTDEyIDE1TDE0IDE1TDE0IDE2TDE1IDE2TDE1IDE1TDE0IDE1TDE0IDE0TDEzIDE0TDEzIDEzWk0xOCAxNEwxOCAxNUwxOSAxNUwxOSAxOEwyMCAxOEwyMCAxOUwxOCAxOUwxOCAyMEwyMCAyMEwyMCAyMUwyMSAyMUwyMSAxOEwyMCAxOEwyMCAxN0wyMSAxN0wyMSAxNFpNOSAxNkw5IDE3TDExIDE3TDExIDE2Wk0xMiAxOEwxMiAxOUwxMyAxOUwxMyAxOFpNMTIgMjBMMTIgMjFMMTMgMjFMMTMgMjBaTTAgMEwwIDdMNyA3TDcgMFpNMSAxTDEgNkw2IDZMNiAxWk0yIDJMMiA1TDUgNUw1IDJaTTE0IDBMMTQgN0wyMSA3TDIxIDBaTTE1IDFMMTUgNkwyMCA2TDIwIDFaTTE2IDJMMTYgNUwxOSA1TDE5IDJaTTAgMTRMMCAyMUw3IDIxTDcgMTRaTTEgMTVMMSAyMEw2IDIwTDYgMTVaTTIgMTZMMiAxOUw1IDE5TDUgMTZaIiBmaWxsPSIjMDAwMDAwIi8+PC9nPjwvZz48L3N2Zz4K"
    },
    {
      "id": 6,
      "ticket_id": "TKT-A9XK2P1V",
      "seat": "V3",
      "row": "R3C3",
      "ticket_type": "VIP",
      "price": "100.00",
      "event": {
        "title": "Above & Beyond #ABGT50",
        "event_datetime": "2026-04-13T18:45:00.000000Z",
        "location": "Derby, UK",
        "latitude": "52.9380000",
        "longitude": "1.4970000"
      },
      "qr_code": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZmZmZiIvPjxnIHRyYW5zZm9ybT0ic2NhbGUoOS41MjQpIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLDApIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik04IDBMOCAxTDkgMUw5IDBaTTEwIDBMMTAgMkw4IDJMOCA1TDkgNUw5IDZMOCA2TDggN0w5IDdMOSA2TDEwIDZMMTAgN0wxMSA3TDExIDhMOCA4TDggOUwxMSA5TDExIDEwTDEwIDEwTDEwIDExTDExIDExTDExIDEyTDEyIDEyTDEyIDEzTDExIDEzTDExIDE0TDEwIDE0TDEwIDE2TDkgMTZMOSAxN0w4IDE3TDggMjFMMTEgMjFMMTEgMThMMTIgMThMMTIgMTlMMTMgMTlMMTMgMjFMMTQgMjFMMTQgMTlMMTUgMTlMMTUgMjFMMTYgMjFMMTYgMjBMMTcgMjBMMTcgMTlMMTYgMTlMMTYgMThMMTcgMThMMTcgMTZMMTggMTZMMTggMTdMMTkgMTdMMTkgMThMMjAgMThMMjAgMTdMMjEgMTdMMjEgMTVMMjAgMTVMMjAgMTZMMTkgMTZMMTkgMTVMMTcgMTVMMTcgMTNMMTYgMTNMMTYgMTFMMTUgMTFMMTUgMTBMMTYgMTBMMTYgOUwxOSA5TDE5IDEwTDE3IDEwTDE3IDExTDE4IDExTDE4IDEzTDE5IDEzTDE5IDE0TDIxIDE0TDIxIDEzTDE5IDEzTDE5IDEyTDIxIDEyTDIxIDExTDIwIDExTDIwIDlMMjEgOUwyMSA4TDIwIDhMMjAgOUwxOSA5TDE5IDhMMTYgOEwxNiA5TDE0IDlMMTQgOEwxMyA4TDEzIDVMMTIgNUwxMiA0TDEzIDRMMTMgM0wxMiAzTDEyIDFMMTMgMUwxMyAwWk0xMCAyTDEwIDRMOSA0TDkgNUwxMSA1TDExIDRMMTIgNEwxMiAzTDExIDNMMTEgMlpNMTEgNkwxMSA3TDEyIDdMMTIgNlpNMCA4TDAgOUwxIDlMMSAxMUwwIDExTDAgMTNMMyAxM0wzIDEyTDQgMTJMNCAxMUwzIDExTDMgMTJMMiAxMkwyIDlMNCA5TDQgMTBMNSAxMEw1IDEzTDcgMTNMNyAxMkw2IDEyTDYgMTFMNyAxMUw3IDEwTDYgMTBMNiA5TDcgOUw3IDhMNiA4TDYgOUw0IDlMNCA4Wk0xMyA5TDEzIDEwTDEyIDEwTDEyIDEyTDEzIDEyTDEzIDEzTDEyIDEzTDEyIDE0TDE0IDE0TDE0IDE1TDExIDE1TDExIDE2TDEwIDE2TDEwIDE4TDExIDE4TDExIDE3TDEyIDE3TDEyIDE4TDEzIDE4TDEzIDE5TDE0IDE5TDE0IDE2TDE1IDE2TDE1IDE4TDE2IDE4TDE2IDE2TDE3IDE2TDE3IDE1TDE2IDE1TDE2IDE2TDE1IDE2TDE1IDE0TDE0IDE0TDE0IDEzTDE1IDEzTDE1IDEyTDEzIDEyTDEzIDEwTDE0IDEwTDE0IDlaTTggMTBMOCAxMkw5IDEyTDkgMTNMOCAxM0w4IDE0TDkgMTRMOSAxM0wxMCAxM0wxMCAxMkw5IDEyTDkgMTBaTTEyIDE2TDEyIDE3TDEzIDE3TDEzIDE2Wk0xOCAxOUwxOCAyMUwyMCAyMUwyMCAyMEwxOSAyMEwxOSAxOVpNMCAwTDAgN0w3IDdMNyAwWk0xIDFMMSA2TDYgNkw2IDFaTTIgMkwyIDVMNSA1TDUgMlpNMTQgMEwxNCA3TDIxIDdMMjEgMFpNMTUgMUwxNSA2TDIwIDZMMjAgMVpNMTYgMkwxNiA1TDE5IDVMMTkgMlpNMCAxNEwwIDIxTDcgMjFMNyAxNFpNMSAxNUwxIDIwTDYgMjBMNiAxNVpNMiAxNkwyIDE5TDUgMTlMNSAxNloiIGZpbGw9IiMwMDAwMDAiLz48L2c+PC9nPjwvc3ZnPgo="
    }
  ]
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name               | Type     | Required | Restrictions | Title | description |
| ------------------ | -------- | -------- | ------------ | ----- | ----------- |
| » status           | string   | true     | none         |       | none        |
| » code             | integer  | true     | none         |       | none        |
| » message          | string   | true     | none         |       | none        |
| » data             | [object] | true     | none         |       | none        |
| »» id              | integer  | true     | none         |       | none        |
| »» ticket_id       | string   | true     | none         |       | none        |
| »» seat            | string   | true     | none         |       | none        |
| »» row             | string   | true     | none         |       | none        |
| »» ticket_type     | string   | true     | none         |       | none        |
| »» price           | string   | true     | none         |       | none        |
| »» event           | object   | true     | none         |       | none        |
| »»» title          | string   | true     | none         |       | none        |
| »»» event_datetime | string   | true     | none         |       | none        |
| »»» location       | string   | true     | none         |       | none        |
| »»» latitude       | string   | true     | none         |       | none        |
| »»» longitude      | string   | true     | none         |       | none        |
| »» qr_code         | string   | true     | none         |       | none        |

## GET download ticket

GET /ticket/download/{id}

### Params

| Name   | Location | Type   | Required | Description                                              |
| ------ | -------- | ------ | -------- | -------------------------------------------------------- |
| id     | path     | string | yes      | required and must be from booking seats ticket_id column |
| Accept | header   | string | yes      | none                                                     |
| lang   | header   | string | yes      | none                                                     |

> Response Examples

> 200 Response

```json
{}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

# customer/events

## GET get event detail by id

GET /customer/event/get/{id}

### Params

| Name   | Location | Type   | Required | Description               |
| ------ | -------- | ------ | -------- | ------------------------- |
| id     | path     | string | yes      | must be from events table |
| Accept | header   | string | yes      | none                      |
| lang   | header   | string | yes      | none                      |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "event details retrieved successfully",
  "data": {
    "id": 4,
    "title": "Open Event",
    "event_datetime": "2026-04-17T18:30:00.000000Z",
    "location": "Derby, United Kingdom",
    "latitude": "52.9380000",
    "longitude": "1.4974000",
    "description": "Experience an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
    "terms_and_conditions": "Tickets once purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice. The organizer will not be responsible for any personal loss or damage, and all attendees must follow the venue rules.",
    "user_id": 9,
    "is_featured": false,
    "created_at": "2026-04-14T13:00:48.000000Z",
    "updated_at": "2026-04-14T13:00:48.000000Z",
    "event_category_id": 1,
    "event_type": "open",
    "event_end_datetime": "2026-04-20 18:30:00",
    "ticket_types": [
      {
        "id": 9,
        "event_id": 4,
        "name": "Genral",
        "price": "50.00",
        "total_seats": 30,
        "created_at": "2026-04-15T10:19:46.000000Z",
        "updated_at": "2026-04-15T10:19:46.000000Z",
        "booked_seats_count": 0,
        "available_seats": 30,
        "seats": []
      },
      {
        "id": 10,
        "event_id": 4,
        "name": "VIP",
        "price": "100.00",
        "total_seats": 70,
        "created_at": "2026-04-15T10:19:46.000000Z",
        "updated_at": "2026-04-15T10:19:46.000000Z",
        "booked_seats_count": 0,
        "available_seats": 70,
        "seats": []
      }
    ]
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                    | Type     | Required | Restrictions | Title | description |
| ----------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status                | string   | true     | none         |       | none        |
| » code                  | integer  | true     | none         |       | none        |
| » message               | string   | true     | none         |       | none        |
| » data                  | object   | true     | none         |       | none        |
| »» id                   | integer  | true     | none         |       | none        |
| »» title                | string   | true     | none         |       | none        |
| »» event_datetime       | string   | true     | none         |       | none        |
| »» location             | string   | true     | none         |       | none        |
| »» latitude             | string   | true     | none         |       | none        |
| »» longitude            | string   | true     | none         |       | none        |
| »» description          | string   | true     | none         |       | none        |
| »» terms_and_conditions | string   | true     | none         |       | none        |
| »» user_id              | integer  | true     | none         |       | none        |
| »» is_featured          | boolean  | true     | none         |       | none        |
| »» created_at           | string   | true     | none         |       | none        |
| »» updated_at           | string   | true     | none         |       | none        |
| »» event_category_id    | integer  | true     | none         |       | none        |
| »» event_type           | string   | true     | none         |       | none        |
| »» event_end_datetime   | string   | true     | none         |       | none        |
| »» ticket_types         | [object] | true     | none         |       | none        |
| »»» id                  | integer  | true     | none         |       | none        |
| »»» event_id            | integer  | true     | none         |       | none        |
| »»» name                | string   | true     | none         |       | none        |
| »»» price               | string   | true     | none         |       | none        |
| »»» total_seats         | integer  | true     | none         |       | none        |
| »»» created_at          | string   | true     | none         |       | none        |
| »»» updated_at          | string   | true     | none         |       | none        |
| »»» booked_seats_count  | integer  | true     | none         |       | none        |
| »»» available_seats     | integer  | true     | none         |       | none        |
| »»» seats               | [any]    | true     | none         |       | none        |

## GET get all events

GET /customer/events/all

### Params

| Name        | Location | Type   | Required | Description                                      |
| ----------- | -------- | ------ | -------- | ------------------------------------------------ |
| category_id | query    | string | no       | nullable and must be from event_categories table |
| Accept      | header   | string | yes      | none                                             |
| lang        | header   | string | yes      | none                                             |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "events retrieved successfully",
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 4,
        "title": "Open Event",
        "event_datetime": "2026-04-17T18:30:00.000000Z",
        "location": "Derby, United Kingdom",
        "latitude": "52.9380000",
        "longitude": "1.4974000",
        "description": "Experience an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
        "terms_and_conditions": "Tickets once purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice. The organizer will not be responsible for any personal loss or damage, and all attendees must follow the venue rules.",
        "user_id": 9,
        "is_featured": false,
        "created_at": "2026-04-14T13:00:48.000000Z",
        "updated_at": "2026-04-14T13:00:48.000000Z",
        "event_category_id": 1,
        "event_type": "open",
        "event_end_datetime": "2026-04-20 18:30:00",
        "is_favorited": false,
        "attachments": [
          {
            "id": 4,
            "event_id": 4,
            "attachment_url": "http://beat-fan-backend-.test/storage/event_attachments/4/1776171649_testuser1.png",
            "attachment_type": "image/png",
            "created_at": "2026-04-14T13:00:50.000000Z",
            "updated_at": "2026-04-14T13:00:50.000000Z"
          }
        ],
        "category": {
          "id": 1,
          "name": "Concert"
        }
      }
    ],
    "first_page_url": "http://beat-fan-backend-.test/api/customer/events/all?page=1",
    "from": 1,
    "last_page": 1,
    "last_page_url": "http://beat-fan-backend-.test/api/customer/events/all?page=1",
    "links": [
      {
        "url": null,
        "label": "&laquo; Previous",
        "page": null,
        "active": false
      },
      {
        "url": "http://beat-fan-backend-.test/api/customer/events/all?page=1",
        "label": "1",
        "page": 1,
        "active": true
      },
      {
        "url": null,
        "label": "Next &raquo;",
        "page": null,
        "active": false
      }
    ],
    "next_page_url": null,
    "path": "http://beat-fan-backend-.test/api/customer/events/all",
    "per_page": 10,
    "prev_page_url": null,
    "to": 1,
    "total": 1
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                     | Type         | Required | Restrictions | Title | description |
| ------------------------ | ------------ | -------- | ------------ | ----- | ----------- |
| » status                 | string       | true     | none         |       | none        |
| » code                   | integer      | true     | none         |       | none        |
| » message                | string       | true     | none         |       | none        |
| » data                   | object       | true     | none         |       | none        |
| »» current_page          | integer      | true     | none         |       | none        |
| »» data                  | [object]     | true     | none         |       | none        |
| »»» id                   | integer      | false    | none         |       | none        |
| »»» title                | string       | false    | none         |       | none        |
| »»» event_datetime       | string       | false    | none         |       | none        |
| »»» location             | string       | false    | none         |       | none        |
| »»» latitude             | string       | false    | none         |       | none        |
| »»» longitude            | string       | false    | none         |       | none        |
| »»» description          | string       | false    | none         |       | none        |
| »»» terms_and_conditions | string       | false    | none         |       | none        |
| »»» user_id              | integer      | false    | none         |       | none        |
| »»» is_featured          | boolean      | false    | none         |       | none        |
| »»» created_at           | string       | false    | none         |       | none        |
| »»» updated_at           | string       | false    | none         |       | none        |
| »»» event_category_id    | integer      | false    | none         |       | none        |
| »»» event_type           | string       | false    | none         |       | none        |
| »»» event_end_datetime   | string       | false    | none         |       | none        |
| »»» is_favorited         | boolean      | false    | none         |       | none        |
| »»» attachments          | [object]     | false    | none         |       | none        |
| »»»» id                  | integer      | false    | none         |       | none        |
| »»»» event_id            | integer      | false    | none         |       | none        |
| »»»» attachment_url      | string       | false    | none         |       | none        |
| »»»» attachment_type     | string       | false    | none         |       | none        |
| »»»» created_at          | string       | false    | none         |       | none        |
| »»»» updated_at          | string       | false    | none         |       | none        |
| »»» category             | object       | false    | none         |       | none        |
| »»»» id                  | integer      | true     | none         |       | none        |
| »»»» name                | string       | true     | none         |       | none        |
| »» first_page_url        | string       | true     | none         |       | none        |
| »» from                  | integer      | true     | none         |       | none        |
| »» last_page             | integer      | true     | none         |       | none        |
| »» last_page_url         | string       | true     | none         |       | none        |
| »» links                 | [object]     | true     | none         |       | none        |
| »»» url                  | string¦null  | true     | none         |       | none        |
| »»» label                | string       | true     | none         |       | none        |
| »»» page                 | integer¦null | true     | none         |       | none        |
| »»» active               | boolean      | true     | none         |       | none        |
| »» next_page_url         | null         | true     | none         |       | none        |
| »» path                  | string       | true     | none         |       | none        |
| »» per_page              | integer      | true     | none         |       | none        |
| »» prev_page_url         | null         | true     | none         |       | none        |
| »» to                    | integer      | true     | none         |       | none        |
| »» total                 | integer      | true     | none         |       | none        |

## POST reserve seats (for 30 min)

POST /customer/event/reserve-seats

> Body Parameters

```yaml
'seat_ids[0]': '121'
'seat_ids[1]': '151'
```

### Params

| Name          | Location | Type   | Required | Description                                              |
| ------------- | -------- | ------ | -------- | -------------------------------------------------------- |
| Accept        | header   | string | yes      | none                                                     |
| body          | body     | object | no       | none                                                     |
| » seat_ids[0] | body     | string | yes      | required and must be array and must contain ids of seats |
| » seat_ids[1] | body     | string | yes      | none                                                     |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Seats reserved for 30 minutes"
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |

## POST book seats (theatre)

POST /customer/event/book-seats

> Body Parameters

```yaml
'seat_ids[0]': '121'
'seat_ids[1]': '151'
```

### Params

| Name          | Location | Type   | Required | Description                                              |
| ------------- | -------- | ------ | -------- | -------------------------------------------------------- |
| Accept        | header   | string | yes      | none                                                     |
| body          | body     | object | no       | none                                                     |
| » seat_ids[0] | body     | string | yes      | required and must be array and must contain ids of seats |
| » seat_ids[1] | body     | string | yes      | none                                                     |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "message": "Seats booked successfully",
  "data": {
    "user_id": 1,
    "event_id": 1,
    "total_amount": 150,
    "updated_at": "2026-04-10T11:11:46.000000Z",
    "created_at": "2026-04-10T11:11:46.000000Z",
    "id": 3,
    "seats": [
      {
        "id": 3,
        "event_id": 1,
        "event_ticket_type_id": 1,
        "seat_number": "G3",
        "position": "R1C3",
        "is_booked": 1,
        "status": "booked",
        "reserved_until": null,
        "reserved_by": null,
        "created_at": "2026-04-09T10:11:08.000000Z",
        "updated_at": "2026-04-10T11:11:46.000000Z",
        "pivot": {
          "booking_id": 3,
          "event_seat_id": 3,
          "price": "50.00"
        },
        "ticket_type": {
          "id": 1,
          "event_id": 1,
          "name": "Genral",
          "price": "50.00",
          "total_seats": 50,
          "created_at": "2026-04-09T09:36:02.000000Z",
          "updated_at": "2026-04-09T09:36:02.000000Z"
        }
      },
      {
        "id": 13,
        "event_id": 1,
        "event_ticket_type_id": 2,
        "seat_number": "V3",
        "position": "R3C3",
        "is_booked": 1,
        "status": "booked",
        "reserved_until": null,
        "reserved_by": null,
        "created_at": "2026-04-09T10:11:08.000000Z",
        "updated_at": "2026-04-10T11:11:46.000000Z",
        "pivot": {
          "booking_id": 3,
          "event_seat_id": 13,
          "price": "100.00"
        },
        "ticket_type": {
          "id": 2,
          "event_id": 1,
          "name": "VIP",
          "price": "100.00",
          "total_seats": 50,
          "created_at": "2026-04-09T09:36:02.000000Z",
          "updated_at": "2026-04-09T09:36:02.000000Z"
        }
      }
    ]
  }
}
```

> 422 Response

```json
{
  "status": "failed",
  "code": 422,
  "message": "Seat G2 is not reserved by you or expired"
}
```

### Responses

| HTTP Status Code | Meaning                                                                  | Description | Data schema |
| ---------------- | ------------------------------------------------------------------------ | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)                  | none        | Inline      |
| 422              | [Unprocessable Entity](https://tools.ietf.org/html/rfc2518#section-10.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                     | Type     | Required | Restrictions | Title | description |
| ------------------------ | -------- | -------- | ------------ | ----- | ----------- |
| » status                 | string   | true     | none         |       | none        |
| » message                | string   | true     | none         |       | none        |
| » data                   | object   | true     | none         |       | none        |
| »» user_id               | integer  | true     | none         |       | none        |
| »» event_id              | integer  | true     | none         |       | none        |
| »» total_amount          | integer  | true     | none         |       | none        |
| »» updated_at            | string   | true     | none         |       | none        |
| »» created_at            | string   | true     | none         |       | none        |
| »» id                    | integer  | true     | none         |       | none        |
| »» seats                 | [object] | true     | none         |       | none        |
| »»» id                   | integer  | true     | none         |       | none        |
| »»» event_id             | integer  | true     | none         |       | none        |
| »»» event_ticket_type_id | integer  | true     | none         |       | none        |
| »»» seat_number          | string   | true     | none         |       | none        |
| »»» position             | string   | true     | none         |       | none        |
| »»» is_booked            | integer  | true     | none         |       | none        |
| »»» status               | string   | true     | none         |       | none        |
| »»» reserved_until       | null     | true     | none         |       | none        |
| »»» reserved_by          | null     | true     | none         |       | none        |
| »»» created_at           | string   | true     | none         |       | none        |
| »»» updated_at           | string   | true     | none         |       | none        |
| »»» pivot                | object   | true     | none         |       | none        |
| »»»» booking_id          | integer  | true     | none         |       | none        |
| »»»» event_seat_id       | integer  | true     | none         |       | none        |
| »»»» price               | string   | true     | none         |       | none        |
| »»» ticket_type          | object   | true     | none         |       | none        |
| »»»» id                  | integer  | true     | none         |       | none        |
| »»»» event_id            | integer  | true     | none         |       | none        |
| »»»» name                | string   | true     | none         |       | none        |
| »»»» price               | string   | true     | none         |       | none        |
| »»»» total_seats         | integer  | true     | none         |       | none        |
| »»»» created_at          | string   | true     | none         |       | none        |
| »»»» updated_at          | string   | true     | none         |       | none        |

HTTP Status Code **422**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |

## POST book open seats

POST /customer/event/book-open-tickets

> Body Parameters

```yaml
event_id: '4'
ticket_type_id: '9'
quantity: '2'
```

### Params

| Name             | Location | Type   | Required | Description                                        |
| ---------------- | -------- | ------ | -------- | -------------------------------------------------- |
| Accept           | header   | string | yes      | none                                               |
| body             | body     | object | no       | none                                               |
| » event_id       | body     | string | yes      | required and must be from events table             |
| » ticket_type_id | body     | string | yes      | required and must be from event_ticket_types table |
| » quantity       | body     | string | yes      | required and must be integer and min value is 1    |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "message": "Tickets booked successfully",
  "data": {
    "user_id": 1,
    "event_id": 4,
    "total_amount": 100,
    "updated_at": "2026-04-15T13:03:20.000000Z",
    "created_at": "2026-04-15T13:03:20.000000Z",
    "id": 5
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name            | Type    | Required | Restrictions | Title | description |
| --------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status        | string  | true     | none         |       | none        |
| » message       | string  | true     | none         |       | none        |
| » data          | object  | true     | none         |       | none        |
| »» user_id      | integer | true     | none         |       | none        |
| »» event_id     | integer | true     | none         |       | none        |
| »» total_amount | integer | true     | none         |       | none        |
| »» updated_at   | string  | true     | none         |       | none        |
| »» created_at   | string  | true     | none         |       | none        |
| »» id           | integer | true     | none         |       | none        |

## POST toggle favorite/unfavorite Event

POST /customer/event/toggle-favorite/{id}

### Params

| Name   | Location | Type   | Required | Description                            |
| ------ | -------- | ------ | -------- | -------------------------------------- |
| id     | path     | string | yes      | required and must be from events table |
| Accept | header   | string | yes      | none                                   |
| lang   | header   | string | yes      | none                                   |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Added to favorites",
  "is_favorited": true
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name           | Type    | Required | Restrictions | Title | description |
| -------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status       | string  | true     | none         |       | none        |
| » code         | integer | true     | none         |       | none        |
| » message      | string  | true     | none         |       | none        |
| » is_favorited | boolean | true     | none         |       | none        |

## GET getAllFavoriteEvents

GET /customer/favorite-events/all

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| lang   | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "favorite events retrieved successfully",
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1,
        "title": "Above & Beyond #ABGT50",
        "event_datetime": "2026-04-10T18:45:00.000000Z",
        "location": "Derby, UK",
        "latitude": "52.9380000",
        "longitude": "1.4970000",
        "description": "Experiencee an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
        "terms_and_conditions": "Tickets oncee purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice. The organizer will not be responsible for any personal loss or damage, and all attendees must follow the venue rules.",
        "user_id": 9,
        "is_featured": false,
        "created_at": "2026-04-08T09:08:16.000000Z",
        "updated_at": "2026-04-08T09:12:25.000000Z",
        "event_category_id": 2,
        "attachments": [
          {
            "id": 1,
            "event_id": 1,
            "attachment_url": "http://beat-fan-backend-.test/storage/event_attachments/1/1775639297_testuser1.png",
            "attachment_type": "image/png",
            "created_at": "2026-04-08T09:08:17.000000Z",
            "updated_at": "2026-04-08T09:08:17.000000Z"
          }
        ],
        "pivot": {
          "user_id": 1,
          "event_id": 1,
          "created_at": "2026-04-10T12:27:01.000000Z",
          "updated_at": "2026-04-10T12:27:01.000000Z"
        }
      }
    ],
    "first_page_url": "http://beat-fan-backend-.test/api/customer/favorite-events/all?page=1",
    "from": 1,
    "last_page": 1,
    "last_page_url": "http://beat-fan-backend-.test/api/customer/favorite-events/all?page=1",
    "links": [
      {
        "url": null,
        "label": "&laquo; Previous",
        "page": null,
        "active": false
      },
      {
        "url": "http://beat-fan-backend-.test/api/customer/favorite-events/all?page=1",
        "label": "1",
        "page": 1,
        "active": true
      },
      {
        "url": null,
        "label": "Next &raquo;",
        "page": null,
        "active": false
      }
    ],
    "next_page_url": null,
    "path": "http://beat-fan-backend-.test/api/customer/favorite-events/all",
    "per_page": 10,
    "prev_page_url": null,
    "to": 1,
    "total": 1
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                     | Type         | Required | Restrictions | Title | description |
| ------------------------ | ------------ | -------- | ------------ | ----- | ----------- |
| » status                 | string       | true     | none         |       | none        |
| » code                   | integer      | true     | none         |       | none        |
| » message                | string       | true     | none         |       | none        |
| » data                   | object       | true     | none         |       | none        |
| »» current_page          | integer      | true     | none         |       | none        |
| »» data                  | [object]     | true     | none         |       | none        |
| »»» id                   | integer      | false    | none         |       | none        |
| »»» title                | string       | false    | none         |       | none        |
| »»» event_datetime       | string       | false    | none         |       | none        |
| »»» location             | string       | false    | none         |       | none        |
| »»» latitude             | string       | false    | none         |       | none        |
| »»» longitude            | string       | false    | none         |       | none        |
| »»» description          | string       | false    | none         |       | none        |
| »»» terms_and_conditions | string       | false    | none         |       | none        |
| »»» user_id              | integer      | false    | none         |       | none        |
| »»» is_featured          | boolean      | false    | none         |       | none        |
| »»» created_at           | string       | false    | none         |       | none        |
| »»» updated_at           | string       | false    | none         |       | none        |
| »»» event_category_id    | integer      | false    | none         |       | none        |
| »»» attachments          | [object]     | false    | none         |       | none        |
| »»»» id                  | integer      | false    | none         |       | none        |
| »»»» event_id            | integer      | false    | none         |       | none        |
| »»»» attachment_url      | string       | false    | none         |       | none        |
| »»»» attachment_type     | string       | false    | none         |       | none        |
| »»»» created_at          | string       | false    | none         |       | none        |
| »»»» updated_at          | string       | false    | none         |       | none        |
| »»» pivot                | object       | false    | none         |       | none        |
| »»»» user_id             | integer      | true     | none         |       | none        |
| »»»» event_id            | integer      | true     | none         |       | none        |
| »»»» created_at          | string       | true     | none         |       | none        |
| »»»» updated_at          | string       | true     | none         |       | none        |
| »» first_page_url        | string       | true     | none         |       | none        |
| »» from                  | integer      | true     | none         |       | none        |
| »» last_page             | integer      | true     | none         |       | none        |
| »» last_page_url         | string       | true     | none         |       | none        |
| »» links                 | [object]     | true     | none         |       | none        |
| »»» url                  | string¦null  | true     | none         |       | none        |
| »»» label                | string       | true     | none         |       | none        |
| »»» page                 | integer¦null | true     | none         |       | none        |
| »»» active               | boolean      | true     | none         |       | none        |
| »» next_page_url         | null         | true     | none         |       | none        |
| »» path                  | string       | true     | none         |       | none        |
| »» per_page              | integer      | true     | none         |       | none        |
| »» prev_page_url         | null         | true     | none         |       | none        |
| »» to                    | integer      | true     | none         |       | none        |
| »» total                 | integer      | true     | none         |       | none        |

## GET getAllBookings

GET /customer/bookings/all

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| lang   | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

# customer/search

## GET search

GET /customer/search

### Params

| Name   | Location | Type   | Required | Description                                                        |
| ------ | -------- | ------ | -------- | ------------------------------------------------------------------ |
| query  | query    | string | no       | nullable and must be string search like event name, musicin name , |
| Accept | header   | string | yes      | none                                                               |
| lang   | header   | string | yes      | none                                                               |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Search results fetched successfully.",
  "data": [
    {
      "type": "provider_service",
      "id": 5,
      "title": "band",
      "category": "Artists",
      "starting_price": "400.00",
      "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      "services": ["wedding", "concert"],
      "image": "http://beat-fan-backend-.test/storage/provider_images/1/1774509146_WhatsApp_Image_2025-12-17_at_6.31.50_PM_(2).jpeg",
      "provider_type": "band",
      "city": "Lahore",
      "is_favorited": false
    },
    {
      "type": "provider_service",
      "id": 4,
      "title": "music",
      "category": "Artists",
      "starting_price": "400.00",
      "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      "services": ["wedding", "concert"],
      "image": "http://beat-fan-backend-.test/storage/provider_images/1/1774509146_WhatsApp_Image_2025-12-17_at_6.31.50_PM_(2).jpeg",
      "provider_type": "band",
      "city": "Lahore",
      "is_favorited": true
    },
    {
      "type": "event",
      "id": 4,
      "name": "Open Event",
      "event_type": "open",
      "description": "Experience an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
      "image": "http://beat-fan-backend-.test/storage/event_attachments/4/1776171649_testuser1.png",
      "event_start_datetime": "2026-04-17T18:30:00.000000Z",
      "event_end_datetime": "2026-04-20 18:30:00",
      "location": "Derby, United Kingdom",
      "is_favorited": false
    }
  ]
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                    | Type     | Required | Restrictions | Title | description |
| ----------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status                | string   | true     | none         |       | none        |
| » code                  | integer  | true     | none         |       | none        |
| » message               | string   | true     | none         |       | none        |
| » data                  | [object] | true     | none         |       | none        |
| »» type                 | string   | true     | none         |       | none        |
| »» id                   | integer  | true     | none         |       | none        |
| »» title                | string   | true     | none         |       | none        |
| »» category             | string   | true     | none         |       | none        |
| »» starting_price       | string   | true     | none         |       | none        |
| »» description          | string   | true     | none         |       | none        |
| »» services             | [string] | true     | none         |       | none        |
| »» image                | string   | true     | none         |       | none        |
| »» provider_type        | string   | true     | none         |       | none        |
| »» city                 | string   | true     | none         |       | none        |
| »» is_favorited         | boolean  | true     | none         |       | none        |
| »» name                 | string   | false    | none         |       | none        |
| »» event_type           | string   | false    | none         |       | none        |
| »» event_start_datetime | string   | false    | none         |       | none        |
| »» event_end_datetime   | string   | false    | none         |       | none        |
| »» location             | string   | false    | none         |       | none        |

# User

## POST update profile

POST /user/profile/update

> Body Parameters

```yaml
name: test
image: string
```

### Params

| Name    | Location | Type           | Required | Description                 |
| ------- | -------- | -------------- | -------- | --------------------------- |
| Accept  | header   | string         | yes      | none                        |
| body    | body     | object         | no       | none                        |
| » name  | body     | string         | yes      | nullable and must be string |
| » image | body     | string(binary) | yes      | nullable and must be fie    |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "User profile updated successfully",
  "data": {
    "id": 2,
    "name": "test",
    "email": "asharjelani97@gmail.com",
    "phone": "+966541231232",
    "email_verified_at": null,
    "type": "provider",
    "provider_name": null,
    "provider_id": null,
    "social_login": false,
    "image": "http://beat-fan-backend-.test/storage/user_image/2/1775055446_WhatsApp_Image_2025-12-17_at_6.31.50_PM_(1).jpeg",
    "created_at": "2026-03-25T14:00:01.000000Z",
    "updated_at": "2026-04-01T14:57:27.000000Z",
    "deleted_at": null,
    "lang": "en"
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                 | Type    | Required | Restrictions | Title | description |
| -------------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status             | string  | true     | none         |       | none        |
| » code               | integer | true     | none         |       | none        |
| » message            | string  | true     | none         |       | none        |
| » data               | object  | true     | none         |       | none        |
| »» id                | integer | true     | none         |       | none        |
| »» name              | string  | true     | none         |       | none        |
| »» email             | string  | true     | none         |       | none        |
| »» phone             | string  | true     | none         |       | none        |
| »» email_verified_at | null    | true     | none         |       | none        |
| »» type              | string  | true     | none         |       | none        |
| »» provider_name     | null    | true     | none         |       | none        |
| »» provider_id       | null    | true     | none         |       | none        |
| »» social_login      | boolean | true     | none         |       | none        |
| »» image             | string  | true     | none         |       | none        |
| »» created_at        | string  | true     | none         |       | none        |
| »» updated_at        | string  | true     | none         |       | none        |
| »» deleted_at        | null    | true     | none         |       | none        |
| »» lang              | string  | true     | none         |       | none        |

## POST update lang

POST /user/lang/update

> Body Parameters

```yaml
lang: en
```

### Params

| Name   | Location | Type   | Required | Description                       |
| ------ | -------- | ------ | -------- | --------------------------------- |
| Accept | header   | string | yes      | none                              |
| body   | body     | object | no       | none                              |
| » lang | body     | string | yes      | required and can only be en or ar |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "User language updated successfully",
  "data": {
    "id": 2,
    "name": "ashar ahmed",
    "email": "asharjelani97@gmail.com",
    "phone": "+966541231232",
    "email_verified_at": null,
    "type": "provider",
    "provider_name": null,
    "provider_id": null,
    "social_login": false,
    "image": null,
    "created_at": "2026-03-25T14:00:01.000000Z",
    "updated_at": "2026-04-01T14:56:12.000000Z",
    "deleted_at": null,
    "lang": "en"
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                 | Type    | Required | Restrictions | Title | description |
| -------------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status             | string  | true     | none         |       | none        |
| » code               | integer | true     | none         |       | none        |
| » message            | string  | true     | none         |       | none        |
| » data               | object  | true     | none         |       | none        |
| »» id                | integer | true     | none         |       | none        |
| »» name              | string  | true     | none         |       | none        |
| »» email             | string  | true     | none         |       | none        |
| »» phone             | string  | true     | none         |       | none        |
| »» email_verified_at | null    | true     | none         |       | none        |
| »» type              | string  | true     | none         |       | none        |
| »» provider_name     | null    | true     | none         |       | none        |
| »» provider_id       | null    | true     | none         |       | none        |
| »» social_login      | boolean | true     | none         |       | none        |
| »» image             | null    | true     | none         |       | none        |
| »» created_at        | string  | true     | none         |       | none        |
| »» updated_at        | string  | true     | none         |       | none        |
| »» deleted_at        | null    | true     | none         |       | none        |
| »» lang              | string  | true     | none         |       | none        |

## POST delete account

POST /user/delete-account

> Body Parameters

```yaml
{}
```

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| body   | body     | object | no       | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "User account deleted successfully",
  "data": null
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |
| » data    | null    | true     | none         |       | none        |

## GET get profile

GET /user/profile

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "User details fetched successfully",
  "data": {
    "id": 2,
    "name": "ashar ahmed",
    "email": "asharjelani97@gmail.com",
    "phone": "+966541231232",
    "email_verified_at": null,
    "type": "provider",
    "provider_name": null,
    "provider_id": null,
    "social_login": false,
    "image": null,
    "created_at": "2026-03-25T14:00:01.000000Z",
    "updated_at": "2026-03-25T14:00:01.000000Z",
    "deleted_at": null,
    "lang": null,
    "user_detail": {
      "id": 1,
      "user_id": 2,
      "provider_type": "band",
      "image": "http://beat-fan-backend-.test/storage/provider_images/1/1774509146_WhatsApp_Image_2025-12-17_at_6.31.50_PM_(2).jpeg",
      "activity_type": "music",
      "instruments": ["guitar", "piano"],
      "bio": "I am a professional musician with 5 years experience",
      "city": "Lahore",
      "phone": "+966541234567",
      "email": "asharjelani97@gmail.com",
      "social_links": [
        "https://instagram.com/test",
        "https://facebook.com/test"
      ],
      "previous_work": "Performed at multiple concerts and events",
      "created_at": "2026-03-25T14:01:34.000000Z",
      "updated_at": "2026-03-26T07:12:26.000000Z"
    }
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                 | Type     | Required | Restrictions | Title | description |
| -------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status             | string   | true     | none         |       | none        |
| » code               | integer  | true     | none         |       | none        |
| » message            | string   | true     | none         |       | none        |
| » data               | object   | true     | none         |       | none        |
| »» id                | integer  | true     | none         |       | none        |
| »» name              | string   | true     | none         |       | none        |
| »» email             | string   | true     | none         |       | none        |
| »» phone             | string   | true     | none         |       | none        |
| »» email_verified_at | null     | true     | none         |       | none        |
| »» type              | string   | true     | none         |       | none        |
| »» provider_name     | null     | true     | none         |       | none        |
| »» provider_id       | null     | true     | none         |       | none        |
| »» social_login      | boolean  | true     | none         |       | none        |
| »» image             | null     | true     | none         |       | none        |
| »» created_at        | string   | true     | none         |       | none        |
| »» updated_at        | string   | true     | none         |       | none        |
| »» deleted_at        | null     | true     | none         |       | none        |
| »» lang              | null     | true     | none         |       | none        |
| »» user_detail       | object   | true     | none         |       | none        |
| »»» id               | integer  | true     | none         |       | none        |
| »»» user_id          | integer  | true     | none         |       | none        |
| »»» provider_type    | string   | true     | none         |       | none        |
| »»» image            | string   | true     | none         |       | none        |
| »»» activity_type    | string   | true     | none         |       | none        |
| »»» instruments      | [string] | true     | none         |       | none        |
| »»» bio              | string   | true     | none         |       | none        |
| »»» city             | string   | true     | none         |       | none        |
| »»» phone            | string   | true     | none         |       | none        |
| »»» email            | string   | true     | none         |       | none        |
| »»» social_links     | [string] | true     | none         |       | none        |
| »»» previous_work    | string   | true     | none         |       | none        |
| »»» created_at       | string   | true     | none         |       | none        |
| »»» updated_at       | string   | true     | none         |       | none        |

# Contact detail

## POST create or update contact detail

POST /contact/details/add

> Body Parameters

```yaml
email: beatfan@gmail.com
website: https://beatfan.com
phone: '+966000000000'
facebook: facebook.com/beatfan12
twitter: ''
instagram: facebook.com/beatfan12
linkedin: ''
youtube: ''
```

### Params

| Name        | Location | Type   | Required | Description                 |
| ----------- | -------- | ------ | -------- | --------------------------- |
| Accept      | header   | string | yes      | none                        |
| body        | body     | object | no       | none                        |
| » email     | body     | string | yes      | nullable and must be string |
| » website   | body     | string | yes      | nullable and must be url    |
| » phone     | body     | string | yes      | nullable and must be string |
| » facebook  | body     | string | yes      | nullable and must be string |
| » twitter   | body     | string | no       | nullable and must be string |
| » instagram | body     | string | yes      | nullable and must be string |
| » linkedin  | body     | string | no       | nullable and must be string |
| » youtube   | body     | string | no       | nullable and must be string |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Contact details added successfully",
  "data": {
    "id": 1,
    "email": "beatfan@gmail.com",
    "website": "https://beatfan.com",
    "phone": "+966000000000",
    "facebook": "facebook.com/beatfan12",
    "twitter": null,
    "instagram": "facebook.com/beatfan12",
    "linkedin": null,
    "youtube": null,
    "created_at": "2026-04-02T09:33:57.000000Z",
    "updated_at": "2026-04-02T09:33:57.000000Z"
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name          | Type    | Required | Restrictions | Title | description |
| ------------- | ------- | -------- | ------------ | ----- | ----------- |
| » status      | string  | true     | none         |       | none        |
| » code        | integer | true     | none         |       | none        |
| » message     | string  | true     | none         |       | none        |
| » data        | object  | true     | none         |       | none        |
| »» id         | integer | true     | none         |       | none        |
| »» email      | string  | true     | none         |       | none        |
| »» website    | string  | true     | none         |       | none        |
| »» phone      | string  | true     | none         |       | none        |
| »» facebook   | string  | true     | none         |       | none        |
| »» twitter    | null    | true     | none         |       | none        |
| »» instagram  | string  | true     | none         |       | none        |
| »» linkedin   | null    | true     | none         |       | none        |
| »» youtube    | null    | true     | none         |       | none        |
| »» created_at | string  | true     | none         |       | none        |
| »» updated_at | string  | true     | none         |       | none        |

## GET get contact detail

GET /contact/details/get

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

# agent/dashboard

## GET dashboard stats

GET /agent/dashboard/stats

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| lang   | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Dashboard statistics retrieved successfully",
  "data": {
    "total_events": 3,
    "ongoing_events": 1,
    "upcoming_events": 1,
    "finished_events": 1,
    "latest_ongoing_events": [
      {
        "id": 4,
        "title": "Open Event",
        "event_datetime": "2026-04-17T18:30:00.000000Z",
        "event_end_datetime": "2026-04-20 18:30:00",
        "booking_start_datetime": "2026-04-16 18:30:00",
        "location": "Derby, United Kingdom",
        "latitude": "52.9380000",
        "longitude": "1.4974000",
        "event_type": "open",
        "thumbnail": "http://beat-fan-backend-.test/storage/event_attachments/4/1776171649_testuser1.png",
        "total_seats": 100,
        "sold_seats": 2,
        "remaining_seats": 98,
        "sold_percentage": 2,
        "remaining_percentage": 98
      }
    ]
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                       | Type     | Required | Restrictions | Title | description |
| -------------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status                   | string   | true     | none         |       | none        |
| » code                     | integer  | true     | none         |       | none        |
| » message                  | string   | true     | none         |       | none        |
| » data                     | object   | true     | none         |       | none        |
| »» total_events            | integer  | true     | none         |       | none        |
| »» ongoing_events          | integer  | true     | none         |       | none        |
| »» upcoming_events         | integer  | true     | none         |       | none        |
| »» finished_events         | integer  | true     | none         |       | none        |
| »» latest_ongoing_events   | [object] | true     | none         |       | none        |
| »»» id                     | integer  | false    | none         |       | none        |
| »»» title                  | string   | false    | none         |       | none        |
| »»» event_datetime         | string   | false    | none         |       | none        |
| »»» event_end_datetime     | string   | false    | none         |       | none        |
| »»» booking_start_datetime | string   | false    | none         |       | none        |
| »»» location               | string   | false    | none         |       | none        |
| »»» latitude               | string   | false    | none         |       | none        |
| »»» longitude              | string   | false    | none         |       | none        |
| »»» event_type             | string   | false    | none         |       | none        |
| »»» thumbnail              | string   | false    | none         |       | none        |
| »»» total_seats            | integer  | false    | none         |       | none        |
| »»» sold_seats             | integer  | false    | none         |       | none        |
| »»» remaining_seats        | integer  | false    | none         |       | none        |
| »»» sold_percentage        | integer  | false    | none         |       | none        |
| »»» remaining_percentage   | integer  | false    | none         |       | none        |

## GET recent tickets sales

GET /agent/dashboard/ticket-sales

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| lang   | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Recent ticket sales retrieved successfully",
  "data": [
    {
      "id": 5,
      "booking_id": "BK-A9XK2P1T",
      "customer": "ashar ahmed",
      "event": "Open Event",
      "price": "100.00",
      "qty": 2,
      "date": "15 Apr, 01:03 PM"
    },
    {
      "id": 4,
      "booking_id": "BK-A9XK2P1S",
      "customer": "ashar ahmed",
      "event": "theatre Event 1",
      "price": "70.00",
      "qty": 2,
      "date": "15 Apr, 01:02 PM"
    }
  ]
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name          | Type     | Required | Restrictions | Title | description |
| ------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status      | string   | true     | none         |       | none        |
| » code        | integer  | true     | none         |       | none        |
| » message     | string   | true     | none         |       | none        |
| » data        | [object] | true     | none         |       | none        |
| »» id         | integer  | true     | none         |       | none        |
| »» booking_id | string   | true     | none         |       | none        |
| »» customer   | string   | true     | none         |       | none        |
| »» event      | string   | true     | none         |       | none        |
| »» price      | string   | true     | none         |       | none        |
| »» qty        | integer  | true     | none         |       | none        |
| »» date       | string   | true     | none         |       | none        |

# agent/events

## GET get event by id

GET /event/get/{id}

### Params

| Name   | Location | Type   | Required | Description               |
| ------ | -------- | ------ | -------- | ------------------------- |
| id     | path     | string | yes      | must be from events table |
| Accept | header   | string | yes      | none                      |
| lang   | header   | string | yes      | none                      |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "event retrieved successfully",
  "data": {
    "id": 1,
    "title": "Above & Beyond #ABGT50",
    "event_datetime": "2026-04-10T18:45:00.000000Z",
    "location": "Derby, UK",
    "latitude": "52.9380000",
    "longitude": "1.4970000",
    "description": "Experiencee an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
    "terms_and_conditions": "Tickets oncee purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice. The organizer will not be responsible for any personal loss or damage, and all attendees must follow the venue rules.",
    "user_id": 9,
    "is_featured": false,
    "created_at": "2026-04-08T09:08:16.000000Z",
    "updated_at": "2026-04-08T09:12:25.000000Z",
    "event_category_id": 2,
    "attachments": [
      {
        "id": 1,
        "event_id": 1,
        "attachment_url": "http://beat-fan-backend-.test/storage/event_attachments/1/1775639297_testuser1.png",
        "attachment_type": "image/png",
        "created_at": "2026-04-08T09:08:17.000000Z",
        "updated_at": "2026-04-08T09:08:17.000000Z"
      }
    ]
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                    | Type     | Required | Restrictions | Title | description |
| ----------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status                | string   | true     | none         |       | none        |
| » code                  | integer  | true     | none         |       | none        |
| » message               | string   | true     | none         |       | none        |
| » data                  | object   | true     | none         |       | none        |
| »» id                   | integer  | true     | none         |       | none        |
| »» title                | string   | true     | none         |       | none        |
| »» event_datetime       | string   | true     | none         |       | none        |
| »» location             | string   | true     | none         |       | none        |
| »» latitude             | string   | true     | none         |       | none        |
| »» longitude            | string   | true     | none         |       | none        |
| »» description          | string   | true     | none         |       | none        |
| »» terms_and_conditions | string   | true     | none         |       | none        |
| »» user_id              | integer  | true     | none         |       | none        |
| »» is_featured          | boolean  | true     | none         |       | none        |
| »» created_at           | string   | true     | none         |       | none        |
| »» updated_at           | string   | true     | none         |       | none        |
| »» event_category_id    | integer  | true     | none         |       | none        |
| »» attachments          | [object] | true     | none         |       | none        |
| »»» id                  | integer  | false    | none         |       | none        |
| »»» event_id            | integer  | false    | none         |       | none        |
| »»» attachment_url      | string   | false    | none         |       | none        |
| »»» attachment_type     | string   | false    | none         |       | none        |
| »»» created_at          | string   | false    | none         |       | none        |
| »»» updated_at          | string   | false    | none         |       | none        |

## POST add event

POST /event/add

> Body Parameters

```yaml
title: theatre Event 1
event_datetime: 2026-04-20 18:30:00
event_end_datetime: 2026-04-20 22:30:00
booking_start_datetime: 2026-04-19 22:30:00
location: Derby, United Kingdom
latitude: '52.9380'
longitude: '1.4974'
description: Experience an unforgettable night filled with live music, stunning
  lights and high-energy performances. Join your friends, feel the beat and
  enjoy your favorite artists on stage. Limited seats available — book your
  tickets now!
terms_and_conditions: Tickets once purchased are non-refundable and
  non-transferable. Entry to the event will only be allowed with a valid ticket
  or QR code. Event details such as timing or lineup may change without prior
  notice. The organizer will not be responsible for any personal loss or damage,
  and all attendees must follow the venue rules.
event_category_id: '1'
event_type: theatre
'attachments[0]': string
```

### Params

| Name                     | Location | Type           | Required | Description                                                                       |
| ------------------------ | -------- | -------------- | -------- | --------------------------------------------------------------------------------- |
| Accept                   | header   | string         | yes      | none                                                                              |
| body                     | body     | object         | no       | none                                                                              |
| » title                  | body     | string         | yes      | required and must be string                                                       |
| » event_datetime         | body     | string         | yes      | required and format must be YYYY-MM-DD HH:MM:SS                                   |
| » event_end_datetime     | body     | string         | yes      | required and format must be YYYY-MM-DD HH:MM:SS and must be after event_datetime  |
| » booking_start_datetime | body     | string         | yes      | required and format must be YYYY-MM-DD HH:MM:SS and must be before event_datetime |
| » location               | body     | string         | yes      | required and must be string                                                       |
| » latitude               | body     | string         | yes      | required and must be integer                                                      |
| » longitude              | body     | string         | yes      | required and must be integer                                                      |
| » description            | body     | string         | yes      | required and must be string                                                       |
| » terms_and_conditions   | body     | string         | yes      | required and must be string                                                       |
| » event_category_id      | body     | string         | yes      | required and must be from event_categories table                                  |
| » event_type             | body     | string         | yes      | required and can only be theatre,open                                             |
| » attachments[0]         | body     | string(binary) | yes      | required and must be array and at least take 1 index                              |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "event created successfully",
  "data": {
    "id": 1,
    "title": "Above & Beyond #ABGT500",
    "event_datetime": "2026-04-10 18:30:00",
    "location": "Derby, United Kingdom",
    "latitude": "52.9380000",
    "longitude": "1.4974000",
    "description": "Experience an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
    "terms_and_conditions": "Tickets once purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice. The organizer will not be responsible for any personal loss or damage, and all attendees must follow the venue rules.",
    "user_id": 9,
    "is_featured": 0,
    "created_at": "2026-04-08T09:08:16.000000Z",
    "updated_at": "2026-04-08T09:08:16.000000Z",
    "event_category_id": 1,
    "attachments": [
      {
        "id": 1,
        "event_id": 1,
        "attachment_url": "http://beat-fan-backend-.test/storage/event_attachments/1/1775639297_testuser1.png",
        "attachment_type": "image/png",
        "created_at": "2026-04-08T09:08:17.000000Z",
        "updated_at": "2026-04-08T09:08:17.000000Z"
      }
    ]
  }
}
```

> 403 Response

```json
{
  "status": "failed",
  "code": 403,
  "message": "only agent can save or update event detail",
  "data": null
}
```

### Responses

| HTTP Status Code | Meaning                                                        | Description | Data schema |
| ---------------- | -------------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)        | none        | Inline      |
| 403              | [Forbidden](https://tools.ietf.org/html/rfc7231#section-6.5.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                    | Type     | Required | Restrictions | Title | description |
| ----------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status                | string   | true     | none         |       | none        |
| » code                  | integer  | true     | none         |       | none        |
| » message               | string   | true     | none         |       | none        |
| » data                  | object   | true     | none         |       | none        |
| »» id                   | integer  | true     | none         |       | none        |
| »» title                | string   | true     | none         |       | none        |
| »» event_datetime       | string   | true     | none         |       | none        |
| »» location             | string   | true     | none         |       | none        |
| »» latitude             | string   | true     | none         |       | none        |
| »» longitude            | string   | true     | none         |       | none        |
| »» description          | string   | true     | none         |       | none        |
| »» terms_and_conditions | string   | true     | none         |       | none        |
| »» user_id              | integer  | true     | none         |       | none        |
| »» is_featured          | integer  | true     | none         |       | none        |
| »» created_at           | string   | true     | none         |       | none        |
| »» updated_at           | string   | true     | none         |       | none        |
| »» event_category_id    | integer  | true     | none         |       | none        |
| »» attachments          | [object] | true     | none         |       | none        |
| »»» id                  | integer  | false    | none         |       | none        |
| »»» event_id            | integer  | false    | none         |       | none        |
| »»» attachment_url      | string   | false    | none         |       | none        |
| »»» attachment_type     | string   | false    | none         |       | none        |
| »»» created_at          | string   | false    | none         |       | none        |
| »»» updated_at          | string   | false    | none         |       | none        |

HTTP Status Code **403**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |
| » data    | null    | true     | none         |       | none        |

## POST setup open event layout (add ticket type)

POST /event/open/layout/setup

> Body Parameters

```yaml
event_id: '4'
'types[0][name]': Genral
'types[0][price]': '50'
'types[0][total_seats]': '30'
'types[1][name]': VIP
'types[1][price]': '100'
'types[1][total_seats]': '70'
```

### Params

| Name                    | Location | Type   | Required | Description                                                                                      |
| ----------------------- | -------- | ------ | -------- | ------------------------------------------------------------------------------------------------ |
| Accept                  | header   | string | yes      | none                                                                                             |
| body                    | body     | object | no       | none                                                                                             |
| » event_id              | body     | string | yes      | required and must be from events table                                                           |
| » types[0][name]        | body     | string | yes      | types array is required and must have at least 1 index and all fields in each index are required |
| » types[0][price]       | body     | string | yes      | required and must be integer                                                                     |
| » types[0][total_seats] | body     | string | yes      | required and must be integer and min value is 1                                                  |
| » types[1][name]        | body     | string | yes      | required and must be string General , VIP                                                        |
| » types[1][price]       | body     | string | yes      | required and must be integer                                                                     |
| » types[1][total_seats] | body     | string | yes      | required and must be integer and min value is 1                                                  |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "open event ticket types created successfully",
  "data": [
    {
      "id": 9,
      "event_id": 4,
      "name": "Genral",
      "price": "50.00",
      "total_seats": 30,
      "created_at": "2026-04-15T10:19:46.000000Z",
      "updated_at": "2026-04-15T10:19:46.000000Z",
      "event": {
        "id": 4,
        "title": "Open Event",
        "event_datetime": "2026-04-17T18:30:00.000000Z",
        "location": "Derby, United Kingdom",
        "latitude": "52.9380000",
        "longitude": "1.4974000",
        "description": "Experience an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
        "terms_and_conditions": "Tickets once purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice. The organizer will not be responsible for any personal loss or damage, and all attendees must follow the venue rules.",
        "user_id": 9,
        "is_featured": false,
        "created_at": "2026-04-14T13:00:48.000000Z",
        "updated_at": "2026-04-14T13:00:48.000000Z",
        "event_category_id": 1,
        "event_type": "open",
        "event_end_datetime": "2026-04-20 18:30:00"
      }
    },
    {
      "id": 10,
      "event_id": 4,
      "name": "VIP",
      "price": "100.00",
      "total_seats": 70,
      "created_at": "2026-04-15T10:19:46.000000Z",
      "updated_at": "2026-04-15T10:19:46.000000Z",
      "event": {
        "id": 4,
        "title": "Open Event",
        "event_datetime": "2026-04-17T18:30:00.000000Z",
        "location": "Derby, United Kingdom",
        "latitude": "52.9380000",
        "longitude": "1.4974000",
        "description": "Experience an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
        "terms_and_conditions": "Tickets once purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice. The organizer will not be responsible for any personal loss or damage, and all attendees must follow the venue rules.",
        "user_id": 9,
        "is_featured": false,
        "created_at": "2026-04-14T13:00:48.000000Z",
        "updated_at": "2026-04-14T13:00:48.000000Z",
        "event_category_id": 1,
        "event_type": "open",
        "event_end_datetime": "2026-04-20 18:30:00"
      }
    }
  ]
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                     | Type     | Required | Restrictions | Title | description |
| ------------------------ | -------- | -------- | ------------ | ----- | ----------- |
| » status                 | string   | true     | none         |       | none        |
| » code                   | integer  | true     | none         |       | none        |
| » message                | string   | true     | none         |       | none        |
| » data                   | [object] | true     | none         |       | none        |
| »» id                    | integer  | true     | none         |       | none        |
| »» event_id              | integer  | true     | none         |       | none        |
| »» name                  | string   | true     | none         |       | none        |
| »» price                 | string   | true     | none         |       | none        |
| »» total_seats           | integer  | true     | none         |       | none        |
| »» created_at            | string   | true     | none         |       | none        |
| »» updated_at            | string   | true     | none         |       | none        |
| »» event                 | object   | true     | none         |       | none        |
| »»» id                   | integer  | true     | none         |       | none        |
| »»» title                | string   | true     | none         |       | none        |
| »»» event_datetime       | string   | true     | none         |       | none        |
| »»» location             | string   | true     | none         |       | none        |
| »»» latitude             | string   | true     | none         |       | none        |
| »»» longitude            | string   | true     | none         |       | none        |
| »»» description          | string   | true     | none         |       | none        |
| »»» terms_and_conditions | string   | true     | none         |       | none        |
| »»» user_id              | integer  | true     | none         |       | none        |
| »»» is_featured          | boolean  | true     | none         |       | none        |
| »»» created_at           | string   | true     | none         |       | none        |
| »»» updated_at           | string   | true     | none         |       | none        |
| »»» event_category_id    | integer  | true     | none         |       | none        |
| »»» event_type           | string   | true     | none         |       | none        |
| »»» event_end_datetime   | string   | true     | none         |       | none        |

## POST setup theatre event layout (add ticket type and seats)

POST /event/theatre/layout/setup

> Body Parameters

```yaml
event_id: '5'
rows: '10'
columns: '10'
'types[0][name]': Genral
'types[0][price]': '20'
'types[0][row_start]': '1'
'types[0][row_end]': '3'
'types[0][column_start]': '1'
'types[0][column_end]': '10'
'types[1][name]': VIP
'types[1][price]': '50'
'types[1][row_start]': '4'
'types[1][row_end]': '10'
'types[1][column_start]': '1'
'types[1][column_end]': '10'
```

### Params

| Name                     | Location | Type   | Required | Description                                     |
| ------------------------ | -------- | ------ | -------- | ----------------------------------------------- |
| Accept                   | header   | string | yes      | none                                            |
| body                     | body     | object | no       | none                                            |
| » event_id               | body     | string | yes      | required and must be from events table          |
| » rows                   | body     | string | yes      | required and must be integer and min value is 1 |
| » columns                | body     | string | yes      | required and must be integer and min value is 1 |
| » types[0][name]         | body     | string | yes      | required and must be string                     |
| » types[0][price]        | body     | string | yes      | required and must be numeric and min value is 1 |
| » types[0][row_start]    | body     | string | yes      | required and must be integer and min value is 1 |
| » types[0][row_end]      | body     | string | yes      | required and must be integer and min value is 1 |
| » types[0][column_start] | body     | string | yes      | required and must be integer and min value is 1 |
| » types[0][column_end]   | body     | string | yes      | required and must be integer and min value is 1 |
| » types[1][name]         | body     | string | yes      | required and must be string                     |
| » types[1][price]        | body     | string | yes      | required and must be numeric and min value is 1 |
| » types[1][row_start]    | body     | string | yes      | required and must be integer and min value is 1 |
| » types[1][row_end]      | body     | string | yes      | required and must be integer and min value is 1 |
| » types[1][column_start] | body     | string | yes      | required and must be integer and min value is 1 |
| » types[1][column_end]   | body     | string | yes      | required and must be integer and min value is 1 |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Event layout created successfully",
  "data": [
    {
      "id": 5,
      "event_id": 5,
      "name": "Genral",
      "price": "20.00",
      "total_seats": 30,
      "created_at": "2026-04-15T09:14:47.000000Z",
      "updated_at": "2026-04-15T09:14:47.000000Z",
      "event": {
        "id": 5,
        "title": "theatre Event 1",
        "event_datetime": "2026-04-20T18:30:00.000000Z",
        "location": "Derby, United Kingdom",
        "latitude": "52.9380000",
        "longitude": "1.4974000",
        "description": "Experience an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
        "terms_and_conditions": "Tickets once purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice. The organizer will not be responsible for any personal loss or damage, and all attendees must follow the venue rules.",
        "user_id": 9,
        "is_featured": false,
        "created_at": "2026-04-15T09:10:57.000000Z",
        "updated_at": "2026-04-15T09:10:57.000000Z",
        "event_category_id": 1,
        "event_type": "theatre",
        "event_end_datetime": "2026-04-20 22:30:00"
      }
    },
    {
      "id": 6,
      "event_id": 5,
      "name": "VIP",
      "price": "50.00",
      "total_seats": 70,
      "created_at": "2026-04-15T09:14:47.000000Z",
      "updated_at": "2026-04-15T09:14:47.000000Z",
      "event": {
        "id": 5,
        "title": "theatre Event 1",
        "event_datetime": "2026-04-20T18:30:00.000000Z",
        "location": "Derby, United Kingdom",
        "latitude": "52.9380000",
        "longitude": "1.4974000",
        "description": "Experience an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
        "terms_and_conditions": "Tickets once purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice. The organizer will not be responsible for any personal loss or damage, and all attendees must follow the venue rules.",
        "user_id": 9,
        "is_featured": false,
        "created_at": "2026-04-15T09:10:57.000000Z",
        "updated_at": "2026-04-15T09:10:57.000000Z",
        "event_category_id": 1,
        "event_type": "theatre",
        "event_end_datetime": "2026-04-20 22:30:00"
      }
    }
  ]
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                     | Type     | Required | Restrictions | Title | description |
| ------------------------ | -------- | -------- | ------------ | ----- | ----------- |
| » status                 | string   | true     | none         |       | none        |
| » code                   | integer  | true     | none         |       | none        |
| » message                | string   | true     | none         |       | none        |
| » data                   | [object] | true     | none         |       | none        |
| »» id                    | integer  | true     | none         |       | none        |
| »» event_id              | integer  | true     | none         |       | none        |
| »» name                  | string   | true     | none         |       | none        |
| »» price                 | string   | true     | none         |       | none        |
| »» total_seats           | integer  | true     | none         |       | none        |
| »» created_at            | string   | true     | none         |       | none        |
| »» updated_at            | string   | true     | none         |       | none        |
| »» event                 | object   | true     | none         |       | none        |
| »»» id                   | integer  | true     | none         |       | none        |
| »»» title                | string   | true     | none         |       | none        |
| »»» event_datetime       | string   | true     | none         |       | none        |
| »»» location             | string   | true     | none         |       | none        |
| »»» latitude             | string   | true     | none         |       | none        |
| »»» longitude            | string   | true     | none         |       | none        |
| »»» description          | string   | true     | none         |       | none        |
| »»» terms_and_conditions | string   | true     | none         |       | none        |
| »»» user_id              | integer  | true     | none         |       | none        |
| »»» is_featured          | boolean  | true     | none         |       | none        |
| »»» created_at           | string   | true     | none         |       | none        |
| »»» updated_at           | string   | true     | none         |       | none        |
| »»» event_category_id    | integer  | true     | none         |       | none        |
| »»» event_type           | string   | true     | none         |       | none        |
| »»» event_end_datetime   | string   | true     | none         |       | none        |

## DELETE delete event by id

DELETE /event/delete/{id}

### Params

| Name   | Location | Type   | Required | Description               |
| ------ | -------- | ------ | -------- | ------------------------- |
| id     | path     | string | yes      | must be from events table |
| Accept | header   | string | yes      | none                      |
| lang   | header   | string | yes      | none                      |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "event deleted successfully",
  "data": null
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |
| » data    | null    | true     | none         |       | none        |

## POST update event

POST /event/update

> Body Parameters

```yaml
event_id: '1'
title: 'Above & Beyond #ABGT50'
event_datetime: 2026-04-10 18:45:00
event_end_datetime: 2026-04-10 21:45:00
booking_start_datetime: 2026-04-09 22:30:00
location: Derby, UK
latitude: '52.938'
longitude: '1.497'
description: Experiencee an unforgettable night filled with live music, stunning
  lights and high-energy performances. Join your friends, feel the beat and
  enjoy your favorite artists on stage. Limited seats available — book your
  tickets now!
terms_and_conditions: Tickets oncee purchased are non-refundable and
  non-transferable. Entry to the event will only be allowed with a valid ticket
  or QR code. Event details such as timing or lineup may change without prior
  notice. The organizer will not be responsible for any personal loss or damage,
  and all attendees must follow the venue rules.
event_category_id: '2'
'attachments[0]': string
```

### Params

| Name                     | Location | Type           | Required | Description                                          |
| ------------------------ | -------- | -------------- | -------- | ---------------------------------------------------- |
| Accept                   | header   | string         | yes      | none                                                 |
| body                     | body     | object         | no       | none                                                 |
| » event_id               | body     | string         | yes      | required and must be from events table               |
| » title                  | body     | string         | yes      | required and must be string                          |
| » event_datetime         | body     | string         | yes      | required and format must be YYYY-MM-DD HH:MM:SS      |
| » event_end_datetime     | body     | string         | yes      | required and must be string                          |
| » booking_start_datetime | body     | string         | yes      | required and must be integer                         |
| » location               | body     | string         | yes      | required and must be integer                         |
| » latitude               | body     | string         | yes      | required and must be string                          |
| » longitude              | body     | string         | yes      | required and must be string                          |
| » description            | body     | string         | yes      | required and must be from event_categories table     |
| » terms_and_conditions   | body     | string         | yes      | required and must be array and at least take 1 index |
| » event_category_id      | body     | string         | yes      | required and must be array and at least take 1 index |
| » attachments[0]         | body     | string(binary) | yes      | required and must be array and at least take 1 index |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "event updated successfully",
  "data": {
    "id": 1,
    "title": "Above & Beyond #ABGT50",
    "event_datetime": "2026-04-10T18:45:00.000000Z",
    "location": "Derby, UK",
    "latitude": "52.9380000",
    "longitude": "1.4970000",
    "description": "Experiencee an unforgettable night filled with live music, stunning lights and high-energy performances. Join your friends, feel the beat and enjoy your favorite artists on stage. Limited seats available — book your tickets now!",
    "terms_and_conditions": "Tickets oncee purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice. The organizer will not be responsible for any personal loss or damage, and all attendees must follow the venue rules.",
    "user_id": 9,
    "is_featured": false,
    "created_at": "2026-04-08T09:08:16.000000Z",
    "updated_at": "2026-04-08T09:12:25.000000Z",
    "event_category_id": 2,
    "attachments": [
      {
        "id": 1,
        "event_id": 1,
        "attachment_url": "http://beat-fan-backend-.test/storage/event_attachments/1/1775639297_testuser1.png",
        "attachment_type": "image/png",
        "created_at": "2026-04-08T09:08:17.000000Z",
        "updated_at": "2026-04-08T09:08:17.000000Z"
      }
    ]
  }
}
```

> 422 Response

```json
{
  "status": "failed",
  "code": 422,
  "message": "The event id field is required."
}
```

### Responses

| HTTP Status Code | Meaning                                                                  | Description | Data schema |
| ---------------- | ------------------------------------------------------------------------ | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1)                  | none        | Inline      |
| 422              | [Unprocessable Entity](https://tools.ietf.org/html/rfc2518#section-10.3) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                    | Type     | Required | Restrictions | Title | description |
| ----------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status                | string   | true     | none         |       | none        |
| » code                  | integer  | true     | none         |       | none        |
| » message               | string   | true     | none         |       | none        |
| » data                  | object   | true     | none         |       | none        |
| »» id                   | integer  | true     | none         |       | none        |
| »» title                | string   | true     | none         |       | none        |
| »» event_datetime       | string   | true     | none         |       | none        |
| »» location             | string   | true     | none         |       | none        |
| »» latitude             | string   | true     | none         |       | none        |
| »» longitude            | string   | true     | none         |       | none        |
| »» description          | string   | true     | none         |       | none        |
| »» terms_and_conditions | string   | true     | none         |       | none        |
| »» user_id              | integer  | true     | none         |       | none        |
| »» is_featured          | boolean  | true     | none         |       | none        |
| »» created_at           | string   | true     | none         |       | none        |
| »» updated_at           | string   | true     | none         |       | none        |
| »» event_category_id    | integer  | true     | none         |       | none        |
| »» attachments          | [object] | true     | none         |       | none        |
| »»» id                  | integer  | false    | none         |       | none        |
| »»» event_id            | integer  | false    | none         |       | none        |
| »»» attachment_url      | string   | false    | none         |       | none        |
| »»» attachment_type     | string   | false    | none         |       | none        |
| »»» created_at          | string   | false    | none         |       | none        |
| »»» updated_at          | string   | false    | none         |       | none        |

HTTP Status Code **422**

| Name      | Type    | Required | Restrictions | Title | description |
| --------- | ------- | -------- | ------------ | ----- | ----------- |
| » status  | string  | true     | none         |       | none        |
| » code    | integer | true     | none         |       | none        |
| » message | string  | true     | none         |       | none        |

## GET getAllEventCategories

GET /event/categories/all

### Params

| Name   | Location | Type   | Required | Description |
| ------ | -------- | ------ | -------- | ----------- |
| Accept | header   | string | yes      | none        |
| lang   | header   | string | yes      | none        |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "event categories retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Concert",
      "status": "active",
      "created_at": "2026-04-07T12:39:56.000000Z",
      "updated_at": "2026-04-07T12:39:56.000000Z"
    },
    {
      "id": 2,
      "name": "Festivals",
      "status": "inactive",
      "created_at": "2026-04-07T12:39:56.000000Z",
      "updated_at": "2026-04-07T12:39:56.000000Z"
    },
    {
      "id": 3,
      "name": "DJ Night",
      "status": "active",
      "created_at": "2026-04-07T12:39:57.000000Z",
      "updated_at": "2026-04-07T12:39:57.000000Z"
    },
    {
      "id": 4,
      "name": "Special Events",
      "status": "active",
      "created_at": "2026-04-07T12:39:57.000000Z",
      "updated_at": "2026-04-07T12:39:57.000000Z"
    }
  ]
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name          | Type     | Required | Restrictions | Title | description |
| ------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status      | string   | true     | none         |       | none        |
| » code        | integer  | true     | none         |       | none        |
| » message     | string   | true     | none         |       | none        |
| » data        | [object] | true     | none         |       | none        |
| »» id         | integer  | true     | none         |       | none        |
| »» name       | string   | true     | none         |       | none        |
| »» status     | string   | true     | none         |       | none        |
| »» created_at | string   | true     | none         |       | none        |
| »» updated_at | string   | true     | none         |       | none        |

## GET getAllEvents

GET /agent/events/all

### Params

| Name   | Location | Type   | Required | Description                                        |
| ------ | -------- | ------ | -------- | -------------------------------------------------- |
| type   | query    | string | no       | nullable and cab only be upcoming,ongoing,finished |
| Accept | header   | string | yes      | none                                               |
| lang   | header   | string | yes      | none                                               |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "Events retrieved successfully",
  "data": [
    {
      "id": 5,
      "title": "theatre Event 1",
      "event_datetime": "2026-04-20T18:30:00.000000Z",
      "event_end_datetime": "2026-04-20 22:30:00",
      "booking_start_datetime": "2026-04-19 18:30:00",
      "location": "Derby, United Kingdom",
      "latitude": "52.9380000",
      "longitude": "1.4974000",
      "event_type": "theatre",
      "thumbnail": "http://beat-fan-backend-.test/storage/event_attachments/5/1776244258_testuser2.png",
      "total_seats": 100,
      "sold_seats": 2,
      "remaining_seats": 98,
      "sold_percentage": 2,
      "remaining_percentage": 98
    },
    {
      "id": 4,
      "title": "Open Event",
      "event_datetime": "2026-04-17T18:30:00.000000Z",
      "event_end_datetime": "2026-04-20 18:30:00",
      "booking_start_datetime": "2026-04-16 18:30:00",
      "location": "Derby, United Kingdom",
      "latitude": "52.9380000",
      "longitude": "1.4974000",
      "event_type": "open",
      "thumbnail": "http://beat-fan-backend-.test/storage/event_attachments/4/1776171649_testuser1.png",
      "total_seats": 100,
      "sold_seats": 2,
      "remaining_seats": 98,
      "sold_percentage": 2,
      "remaining_percentage": 98
    },
    {
      "id": 1,
      "title": "Above & Beyond #ABGT50",
      "event_datetime": "2026-04-13T18:45:00.000000Z",
      "event_end_datetime": "2026-04-13 22:30:00",
      "booking_start_datetime": "2026-04-12 18:45:00",
      "location": "Derby, UK",
      "latitude": "52.9380000",
      "longitude": "1.4970000",
      "event_type": "theatre",
      "thumbnail": "http://beat-fan-backend-.test/storage/event_attachments/1/1775639297_testuser1.png",
      "total_seats": 20,
      "sold_seats": 6,
      "remaining_seats": 14,
      "sold_percentage": 30,
      "remaining_percentage": 70
    }
  ]
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                      | Type     | Required | Restrictions | Title | description |
| ------------------------- | -------- | -------- | ------------ | ----- | ----------- |
| » status                  | string   | true     | none         |       | none        |
| » code                    | integer  | true     | none         |       | none        |
| » message                 | string   | true     | none         |       | none        |
| » data                    | [object] | true     | none         |       | none        |
| »» id                     | integer  | true     | none         |       | none        |
| »» title                  | string   | true     | none         |       | none        |
| »» event_datetime         | string   | true     | none         |       | none        |
| »» event_end_datetime     | string   | true     | none         |       | none        |
| »» booking_start_datetime | string   | true     | none         |       | none        |
| »» location               | string   | true     | none         |       | none        |
| »» latitude               | string   | true     | none         |       | none        |
| »» longitude              | string   | true     | none         |       | none        |
| »» event_type             | string   | true     | none         |       | none        |
| »» thumbnail              | string   | true     | none         |       | none        |
| »» total_seats            | integer  | true     | none         |       | none        |
| »» sold_seats             | integer  | true     | none         |       | none        |
| »» remaining_seats        | integer  | true     | none         |       | none        |
| »» sold_percentage        | integer  | true     | none         |       | none        |
| »» remaining_percentage   | integer  | true     | none         |       | none        |

## GET get event detail by id

GET /agent/event/{id}

### Params

| Name   | Location | Type   | Required | Description               |
| ------ | -------- | ------ | -------- | ------------------------- |
| id     | path     | string | yes      | must be from events table |
| Accept | header   | string | yes      | none                      |
| lang   | header   | string | yes      | none                      |

> Response Examples

> 200 Response

```json
{
  "status": "success",
  "code": 200,
  "message": "event details retrieved successfully",
  "data": {
    "id": 5,
    "title": "theatre Event 1",
    "event_datetime": "2026-04-20T18:30:00.000000Z",
    "event_end_datetime": "2026-04-20 22:30:00",
    "booking_start_datetime": "2026-04-19 18:30:00",
    "location": "Derby, United Kingdom",
    "latitude": "52.9380000",
    "longitude": "1.4974000",
    "event_type": "theatre",
    "attachments": [
      {
        "id": 5,
        "event_id": 5,
        "attachment_url": "http://beat-fan-backend-.test/storage/event_attachments/5/1776244258_testuser2.png"
      }
    ],
    "ticket_types": [
      {
        "id": 7,
        "event_id": 5,
        "name": "Genral",
        "price": "20.00",
        "total_seats": 30,
        "created_at": "2026-04-15T09:33:51.000000Z",
        "updated_at": "2026-04-15T09:33:51.000000Z",
        "booked_seats_count": 1,
        "available_seats": 29,
        "seats": [
          {
            "id": 121,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G1",
            "position": "R1C1",
            "is_booked": 1,
            "status": "booked",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T13:02:04.000000Z"
          },
          {
            "id": 122,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G2",
            "position": "R1C2",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 123,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G3",
            "position": "R1C3",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 124,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G4",
            "position": "R1C4",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 125,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G5",
            "position": "R1C5",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 126,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G6",
            "position": "R1C6",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 127,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G7",
            "position": "R1C7",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 128,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G8",
            "position": "R1C8",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 129,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G9",
            "position": "R1C9",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 130,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G10",
            "position": "R1C10",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 131,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G11",
            "position": "R2C1",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 132,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G12",
            "position": "R2C2",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 133,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G13",
            "position": "R2C3",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 134,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G14",
            "position": "R2C4",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 135,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G15",
            "position": "R2C5",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 136,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G16",
            "position": "R2C6",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 137,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G17",
            "position": "R2C7",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 138,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G18",
            "position": "R2C8",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 139,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G19",
            "position": "R2C9",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 140,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G20",
            "position": "R2C10",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 141,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G21",
            "position": "R3C1",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 142,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G22",
            "position": "R3C2",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 143,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G23",
            "position": "R3C3",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 144,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G24",
            "position": "R3C4",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 145,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G25",
            "position": "R3C5",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 146,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G26",
            "position": "R3C6",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 147,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G27",
            "position": "R3C7",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 148,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G28",
            "position": "R3C8",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 149,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G29",
            "position": "R3C9",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 150,
            "event_id": 5,
            "event_ticket_type_id": 7,
            "seat_number": "G30",
            "position": "R3C10",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          }
        ]
      },
      {
        "id": 8,
        "event_id": 5,
        "name": "VIP",
        "price": "50.00",
        "total_seats": 70,
        "created_at": "2026-04-15T09:33:51.000000Z",
        "updated_at": "2026-04-15T09:33:51.000000Z",
        "booked_seats_count": 1,
        "available_seats": 69,
        "seats": [
          {
            "id": 151,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V1",
            "position": "R4C1",
            "is_booked": 1,
            "status": "booked",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T13:02:04.000000Z"
          },
          {
            "id": 152,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V2",
            "position": "R4C2",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 153,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V3",
            "position": "R4C3",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 154,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V4",
            "position": "R4C4",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 155,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V5",
            "position": "R4C5",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 156,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V6",
            "position": "R4C6",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 157,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V7",
            "position": "R4C7",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 158,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V8",
            "position": "R4C8",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 159,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V9",
            "position": "R4C9",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 160,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V10",
            "position": "R4C10",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 161,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V11",
            "position": "R5C1",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 162,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V12",
            "position": "R5C2",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 163,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V13",
            "position": "R5C3",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 164,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V14",
            "position": "R5C4",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 165,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V15",
            "position": "R5C5",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 166,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V16",
            "position": "R5C6",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 167,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V17",
            "position": "R5C7",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 168,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V18",
            "position": "R5C8",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 169,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V19",
            "position": "R5C9",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 170,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V20",
            "position": "R5C10",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 171,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V21",
            "position": "R6C1",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 172,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V22",
            "position": "R6C2",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 173,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V23",
            "position": "R6C3",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 174,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V24",
            "position": "R6C4",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 175,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V25",
            "position": "R6C5",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 176,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V26",
            "position": "R6C6",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 177,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V27",
            "position": "R6C7",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 178,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V28",
            "position": "R6C8",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 179,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V29",
            "position": "R6C9",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 180,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V30",
            "position": "R6C10",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 181,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V31",
            "position": "R7C1",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 182,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V32",
            "position": "R7C2",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 183,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V33",
            "position": "R7C3",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 184,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V34",
            "position": "R7C4",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 185,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V35",
            "position": "R7C5",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 186,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V36",
            "position": "R7C6",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 187,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V37",
            "position": "R7C7",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 188,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V38",
            "position": "R7C8",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 189,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V39",
            "position": "R7C9",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 190,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V40",
            "position": "R7C10",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 191,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V41",
            "position": "R8C1",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 192,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V42",
            "position": "R8C2",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 193,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V43",
            "position": "R8C3",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 194,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V44",
            "position": "R8C4",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 195,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V45",
            "position": "R8C5",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 196,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V46",
            "position": "R8C6",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 197,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V47",
            "position": "R8C7",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 198,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V48",
            "position": "R8C8",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 199,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V49",
            "position": "R8C9",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 200,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V50",
            "position": "R8C10",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 201,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V51",
            "position": "R9C1",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 202,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V52",
            "position": "R9C2",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 203,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V53",
            "position": "R9C3",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 204,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V54",
            "position": "R9C4",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 205,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V55",
            "position": "R9C5",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 206,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V56",
            "position": "R9C6",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 207,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V57",
            "position": "R9C7",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 208,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V58",
            "position": "R9C8",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 209,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V59",
            "position": "R9C9",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 210,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V60",
            "position": "R9C10",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 211,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V61",
            "position": "R10C1",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 212,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V62",
            "position": "R10C2",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 213,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V63",
            "position": "R10C3",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 214,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V64",
            "position": "R10C4",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 215,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V65",
            "position": "R10C5",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 216,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V66",
            "position": "R10C6",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 217,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V67",
            "position": "R10C7",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 218,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V68",
            "position": "R10C8",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 219,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V69",
            "position": "R10C9",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          },
          {
            "id": 220,
            "event_id": 5,
            "event_ticket_type_id": 8,
            "seat_number": "V70",
            "position": "R10C10",
            "is_booked": 0,
            "status": "available",
            "reserved_until": null,
            "reserved_by": null,
            "created_at": "2026-04-15T09:33:51.000000Z",
            "updated_at": "2026-04-15T09:33:51.000000Z"
          }
        ]
      }
    ],
    "bookings": [
      {
        "id": 4,
        "event_id": 5,
        "user_id": 1,
        "total_amount": "70.00",
        "created_at": "2026-04-15T13:02:04.000000Z",
        "booking_seats_sum_quantity": "2",
        "user": {
          "id": 1,
          "name": "ashar ahmed"
        },
        "event": {
          "id": 5,
          "title": "theatre Event 1",
          "event_type": "theatre"
        }
      }
    ]
  }
}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

HTTP Status Code **200**

| Name                           | Type     | Required | Restrictions | Title | description |
| ------------------------------ | -------- | -------- | ------------ | ----- | ----------- |
| » status                       | string   | true     | none         |       | none        |
| » code                         | integer  | true     | none         |       | none        |
| » message                      | string   | true     | none         |       | none        |
| » data                         | object   | true     | none         |       | none        |
| »» id                          | integer  | true     | none         |       | none        |
| »» title                       | string   | true     | none         |       | none        |
| »» event_datetime              | string   | true     | none         |       | none        |
| »» event_end_datetime          | string   | true     | none         |       | none        |
| »» booking_start_datetime      | string   | true     | none         |       | none        |
| »» location                    | string   | true     | none         |       | none        |
| »» latitude                    | string   | true     | none         |       | none        |
| »» longitude                   | string   | true     | none         |       | none        |
| »» event_type                  | string   | true     | none         |       | none        |
| »» attachments                 | [object] | true     | none         |       | none        |
| »»» id                         | integer  | false    | none         |       | none        |
| »»» event_id                   | integer  | false    | none         |       | none        |
| »»» attachment_url             | string   | false    | none         |       | none        |
| »» ticket_types                | [object] | true     | none         |       | none        |
| »»» id                         | integer  | true     | none         |       | none        |
| »»» event_id                   | integer  | true     | none         |       | none        |
| »»» name                       | string   | true     | none         |       | none        |
| »»» price                      | string   | true     | none         |       | none        |
| »»» total_seats                | integer  | true     | none         |       | none        |
| »»» created_at                 | string   | true     | none         |       | none        |
| »»» updated_at                 | string   | true     | none         |       | none        |
| »»» booked_seats_count         | integer  | true     | none         |       | none        |
| »»» available_seats            | integer  | true     | none         |       | none        |
| »»» seats                      | [object] | true     | none         |       | none        |
| »»»» id                        | integer  | true     | none         |       | none        |
| »»»» event_id                  | integer  | true     | none         |       | none        |
| »»»» event_ticket_type_id      | integer  | true     | none         |       | none        |
| »»»» seat_number               | string   | true     | none         |       | none        |
| »»»» position                  | string   | true     | none         |       | none        |
| »»»» is_booked                 | integer  | true     | none         |       | none        |
| »»»» status                    | string   | true     | none         |       | none        |
| »»»» reserved_until            | null     | true     | none         |       | none        |
| »»»» reserved_by               | null     | true     | none         |       | none        |
| »»»» created_at                | string   | true     | none         |       | none        |
| »»»» updated_at                | string   | true     | none         |       | none        |
| »» bookings                    | [object] | true     | none         |       | none        |
| »»» id                         | integer  | false    | none         |       | none        |
| »»» event_id                   | integer  | false    | none         |       | none        |
| »»» user_id                    | integer  | false    | none         |       | none        |
| »»» total_amount               | string   | false    | none         |       | none        |
| »»» created_at                 | string   | false    | none         |       | none        |
| »»» booking_seats_sum_quantity | string   | false    | none         |       | none        |
| »»» user                       | object   | false    | none         |       | none        |
| »»»» id                        | integer  | true     | none         |       | none        |
| »»»» name                      | string   | true     | none         |       | none        |
| »»» event                      | object   | false    | none         |       | none        |
| »»»» id                        | integer  | true     | none         |       | none        |
| »»»» title                     | string   | true     | none         |       | none        |
| »»»» event_type                | string   | true     | none         |       | none        |

# agent/Bookings

## GET get all bookings

GET /agent/bookings/all

### Params

| Name   | Location | Type   | Required | Description                                                                        |
| ------ | -------- | ------ | -------- | ---------------------------------------------------------------------------------- |
| query  | query    | string | no       | nullable and must be string and could be for booking_id or event name or user name |
| date   | query    | string | no       | nullable and must be in Y-m-d format to find booking on specifici date             |
| Accept | header   | string | yes      | none                                                                               |
| lang   | header   | string | yes      | none                                                                               |

> Response Examples

> 200 Response

```json
{}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

# agent/financials

## GET get all financials

GET /agent/financials/all

### Params

| Name   | Location | Type   | Required | Description                                                                        |
| ------ | -------- | ------ | -------- | ---------------------------------------------------------------------------------- |
| query  | query    | string | no       | nullable and must be string and could be for booking_id or event name or user name |
| month  | query    | string | no       | nullable and must be in Y-m format to find booking on specifici date               |
| Accept | header   | string | yes      | none                                                                               |
| lang   | header   | string | yes      | none                                                                               |

> Response Examples

> 200 Response

```json
{}
```

### Responses

| HTTP Status Code | Meaning                                                 | Description | Data schema |
| ---------------- | ------------------------------------------------------- | ----------- | ----------- |
| 200              | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | none        | Inline      |

### Responses Data Schema

# Data Schema
