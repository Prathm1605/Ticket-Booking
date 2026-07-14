# API Reference

## API Versioning
All current endpoints are mounted under the `/api/v1/` prefix.

**Future Strategies (`/api/v2/`):**
When breaking structural changes occur (e.g., swapping to a GraphQL engine or altering root-level payload contracts), the legacy v1 paths will remain active while the new endpoints will be mounted to `/api/v2/`. Our Express router cleanly encapsulates route versions, allowing both versions to coexist on the exact same infrastructure indefinitely.

## Unified Response Envelopes
To ensure strict frontend consistency, the backend adheres to two unified JSON envelopes.

### Standard Success Structure
```json
{
  "success": true,
  "message": "Resource successfully modified.",
  "data": {
    "id": "123",
    "name": "Resource"
  }
}
```

### Standard Error Structure
Errors explicitly return the logical HTTP status code along with a standardized error block.
```json
{
  "success": false,
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Invalid email or password"
  }
}
```
