# Preraak AI — Spring Boot skeleton

A minimal, buildable Spring Boot backend with a plain HTML/CSS/JS frontend,
wired end to end (frontend → REST API → PostgreSQL). This is the foundation
described in the spec (student/company/college placement platform) — it does
not yet implement the 19 AI features, but gives you a working base to build
them on.

## Project structure

```
preraak-ai/
  pom.xml
  .project / .classpath           # Eclipse project metadata
  src/main/java/com/preraak/ai/
    PreraakAiApplication.java       # entry point
    config/WebConfig.java           # CORS config
    entity/Student.java             # sample JPA entity
    repository/StudentRepository.java
    service/StudentService.java
    controller/StudentController.java   # /api/students CRUD
    controller/HealthController.java    # /api/health
    exception/GlobalExceptionHandler.java
  src/main/resources/
    application.properties          # PostgreSQL + server config
    static/
      index.html
      css/style.css
      js/app.js                     # calls the REST API
  src/test/java/com/preraak/ai/PreraakAiApplicationTests.java
```

## Prerequisites

1. **JDK 17+** — Eclipse STS needs this configured (Window → Preferences →
   Java → Installed JREs).
2. **PostgreSQL** running locally, with a database created:
   ```sql
   CREATE DATABASE preraak_ai;
   ```
3. Eclipse STS (Spring Tool Suite) 4.x.

## Import into Eclipse STS

This project lives at `C:\Users\hp\project\preraak-ai` — a normal folder on
your computer, not a temp/hidden path, so Eclipse's folder browser can see it
directly.

**Option A — Maven import (recommended)**
1. Open Eclipse STS.
2. **File → Import → Maven → Existing Maven Projects**.
3. Click **Browse**, navigate to `C:\Users\hp\project\preraak-ai`, select it.
4. The `pom.xml` should appear checked in the list → click **Finish**.
5. STS downloads dependencies automatically (first time takes a minute — watch the bottom-right progress bar).

**Option B — Existing project import**
1. **File → Import → General → Existing Projects into Workspace**.
2. **Select root directory** → Browse → `C:\Users\hp\project\preraak-ai` → **Finish**.
3. Right-click the project in Package Explorer → **Maven → Update Project** (Alt+F5).

After import, the project should appear in the **Package Explorer** panel on
the left with the name `preraak-ai`.

## Configure the database

Edit `src/main/resources/application.properties` and set your actual
PostgreSQL username/password if different from the defaults:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/preraak_ai
spring.datasource.username=postgres
spring.datasource.password=postgres
```

`spring.jpa.hibernate.ddl-auto=update` means Hibernate will create/update the
`students` table automatically on startup — no manual migration needed for
this skeleton.

## Run it

In STS: right-click the project → **Run As → Spring Boot App**
(or run `PreraakAiApplication.java` as a Java Application).

Once it starts (watch the console for `Tomcat started on port 8080`), open:

```
http://localhost:8080/
```

You'll see the sample page — it calls `/api/health` to confirm the backend is
reachable, and lets you add/list/delete students via `/api/students`, proving
frontend ↔ backend ↔ database all work together.

## API endpoints

| Method | Path                | Description       |
|--------|---------------------|--------------------|
| GET    | `/api/health`       | Health check       |
| GET    | `/api/students`     | List all students  |
| GET    | `/api/students/{id}`| Get one student    |
| POST   | `/api/students`     | Create a student   |
| PUT    | `/api/students/{id}`| Update a student   |
| DELETE | `/api/students/{id}`| Delete a student   |

## Troubleshooting import issues

- **Project not visible in the Import wizard's folder picker**: make sure
  you're browsing to `C:\Users\hp\project\preraak-ai` exactly (the folder
  containing `pom.xml`), not its parent `C:\Users\hp\project`.
- **Red errors after import**: right-click the project → **Maven → Update
  Project** (check "Force Update of Snapshots/Releases") → OK.
- **"JRE System Library" error**: right-click project → **Properties → Java
  Build Path → Libraries** → make sure a JDK 17 (not just a JRE) is selected.
  Install one via **Window → Preferences → Java → Installed JREs → Add** if needed.

## Extending this toward the full spec

This skeleton only covers a generic "Student" entity. To build out the
platform described in your document, a reasonable next step is:

1. Add `Company` and `College` entities/controllers the same way (copy the
   Student pattern: entity → repository → service → controller).
2. Add a `Resume`/`Skill` entity for **Feature 1 (Skill Extraction)** and an
   endpoint that accepts a resume upload and calls an LLM API (e.g. OpenAI)
   from the service layer.
3. Add Spring Security once you need real login/roles for
   Student/Company/College/TPO users.
4. Swap the plain JS frontend for React/Angular later if the UI grows complex
   — the REST API underneath won't need to change.

Ask for any specific feature from the spec (e.g. Feature 1 Skill Extraction,
Feature 9 Candidate Shortlist) and it can be built out fully on top of this
base.
