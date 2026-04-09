# Frontend Notes

Empfohlene Struktur:

```text
src/
  api/
    dto/
    client/
    mappers/
  domain/
    emissions/
  features/
    dashboard/
  components/
  pages/
  utils/
```

Wichtig:
- DTOs nur an der API-Grenze
- Domain-Modelle für UI/Business-Logik
- Formatter und Chart-Adapter getrennt halten
