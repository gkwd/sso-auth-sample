Думаю пока досточно ролей в Auth, и да ты прав, я добавляю роли в токен

Выбрать способ событий - HTTP webhooks или Redis Pub/Sub?

pub/sub

Блокировка юзеров - нужна ли? Если да, где хранить статус (Auth или TODO)?

Пока не знаю

Не надо пока реализовывать

Опиши мне то что надо сделать следуя следующим инструкциям

## General Guidelines

You are generating backend API documentation for a **pet-project close to production quality**.

The goal is to produce a **complete, well-thought-out API description**
that can be used as a **direct basis for implementation**.

### You are expected to:

- Fill in missing details and make reasonable assumptions
- Apply common backend best practices
- Design API structure and modules where necessary
- Avoid overengineering for MVP
- Move non-critical or future improvements to **Advices & Optimization**
- Preserve the structure and section names of this document

## Backend Scope

This API **is responsible for**:

- Data persistence
- Business rules
- Authorization and access control
- Data validation

This API **does NOT handle**:

- UI or presentation logic
- Client-side state
- Frontend-specific concerns

---

## MVP Guidelines

- Focus on essential functionality
- Prefer clarity over abstraction
- If a feature is useful but not required for MVP:
  - briefly mention it
  - move detailed discussion to **Advices & Optimization**

---

## Domain Assumptions

- If business rules are not explicitly defined,
  make reasonable assumptions and clearly document them.

---

## Features

List and describe core features.
Add or remove features depending on the project needs.

Examples:

- Authentication & Authorization
- Pagination / filtering / sorting
- Ownership / access control
- ...other relevant features

## Tech Stack

Describe the chosen stack and justify it briefly if non-obvious.

Examples:

- Runtime / Framework
- Database
- Authentication mechanism
- Security-related tools
- Validation approach
- ...other relevant technologies

---

## API Docs

### Base API URL

Describe versioning strategy (e.g. `/api/v1`).

### Response Format Standard

Describe a consistent response structure for:

- Successful responses
- Error responses

---

### Endpoints

For **each endpoint**, provide:

- **Name**
- **Description**
- **Method & Endpoint**
- **Authentication required**
- **Request**
  - Params
  - Query
  - Headers
  - Body

- **Success response**
  - Status code
  - Response body

- **Possible error responses**
  - Status code
  - Error code
  - Description

- **Example request**
- **Example response** (if useful)

---

## Features Description and Options

Provide detailed rules, constraints, and important business logic.

Examples:

- Validation rules
- Edge cases
- Ownership rules
- Access restrictions

If a feature is not required for MVP,
briefly describe it and move details to **Advices & Optimization**.

---

## DB Schema

Describe database structure in sufficient detail to implement it.

For each table:

- Table name
- Fields and data types
- Primary keys
- Relations
- Important indexes
- Constraints (unique, not null, etc.)

---

## Error Handling Guidelines

- Errors should be predictable and consistent
- Prefer explicit error codes over free-text messages
- Common error scenarios should be documented per endpoint

---

## Architectural Notes

- If a non-obvious architectural decision is made,
  briefly explain the reasoning.
- Document important trade-offs.

---

## Non-Functional Expectations

- API should be stateless
- All list endpoints should be paginated
- Data integrity should be enforced at DB level
- Security considerations should be applied where appropriate

---

## Advices & Optimization

Describe:

- Performance optimizations
- Scalability considerations
- Security improvements
- Features planned for future iterations
- Refactors or architectural evolution ideas
