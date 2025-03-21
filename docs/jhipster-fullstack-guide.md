# 👨‍💻 Developing in JHipster

## Using AI

### Meta Prompt

When using generative AI, make sure the AI is completely aware of the project context. LLMs are a great tool to help with this project, but if it doesn't know the specifics of our project, it will likely create more problems than it will solve (due to incompatibiliteis in package dependencies etc). Before you ask an LLM to do **ANYTHING**, copy and paste this prompt into the AI first:

[LLM Prompt](./LLMPrompt.md)

### Prompt Engineering

Example of a good prompt (after having pasted and sent the above prompt into the LLM):

```
I am responsible for the XXX entity. I would like help implementing XXX. Please guide me through step by step how I should go about implementing it, explaining each step fully. Here is some additional context to this particular implementation: <write anything else here it might find helpful>
```

## 💻 Frontend Guide – Full Stack 101

This guide explains how the frontend in JHipster works using Angular. It assumes no prior knowledge, and walks through how routing, components, and templates work.

---

## 🔁 The Frontend Flow

Here’s the general flow of frontend logic:

1. **Routes** define what page to show at each URL
2. **Components** control the logic and data for a page
3. **Templates (HTML)** render the UI using variables and logic from the component
4. **Services (optional)** are used to fetch data from the backend

---

## 📍 Step 1: Routing

Routing connects URLs to components. You can find the base route configuration here:

📄 `src/main/webapp/app/entity.routes.ts`

```ts
const routes: Routes = [
  {
    path: 'society',
    data: { pageTitle: 'Societies' },
    loadChildren: () => import('./society/society.routes'),
  },
];
```

Then, for each entity, you define its internal routes:

📄 `src/main/webapp/app/entities/society/society.routes.ts`

```ts
const societyRoute: Routes = [
  {
    path: 'view',
    loadComponent: () => import('./detail/society-detail.component').then(m => m.SocietyDetailComponent),
  },
];
```

---

## ➕ Step 2: Creating a Component

Each component is a self-contained unit of UI. A component consists of:

- A `.ts` file (logic)
- A `.html` file (template)
- A `.scss` file (styles)
- A `.spec.ts` file (tests – optional for now)

📁 File structure:

```
society/
├── detail/
│   ├── society-detail.component.ts
│   ├── society-detail.component.html
│   ├── society-detail.component.scss
│   └── society-detail.component.spec.ts
```

📄 Example component:

```ts
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import SharedModule from 'app/shared/shared.module';

@Component({
  standalone: true,
  selector: 'jhi-society-detail',
  templateUrl: './society-detail.component.html',
  styleUrls: ['./society-detail.component.scss'],
  imports: [SharedModule, RouterModule],
})
export class SocietyDetailComponent {}
```

### Key Notes:

- `standalone: true` means this component is self-contained.
- `selector` is the tag name used in HTML (`<jhi-society-detail>`).
- `templateUrl` and `styleUrls` point to the HTML and CSS.
- `imports` lists other modules/components used in this one.

---

## 🧠 Step 3: Writing HTML with Angular

Angular templates let you bind data from your component to your UI.

### 🔄 Interpolation

Show a variable from the `.ts` file:

```html
<h1>{{ society.title }}</h1>
```

### ✅ \*ngIf

Only show something if a condition is true:

```html
<p *ngIf="society.website">Visit our site: {{ society.website }}</p>
```

### 🔁 \*ngFor

Loop through an array:

```html
<li *ngFor="let event of society.events">{{ event.title }}</li>
```

### 🎯 Attribute Binding

Bind dynamic values to attributes:

```html
<img [src]="logoUrl" /> <a [href]="society.website" target="_blank">Website</a>
```

### 🖱️ Event Binding

Call a function when a button is clicked:

```html
<button (click)="setActiveSection('info')">Go to Info</button>
```

---

## 🧩 Using Other Components

You can use components like `<jhi-analytics-page>` inside your template by:

1. Importing it into the `imports` array
2. Using the selector in HTML

Example:

```html
<jhi-analytics-page [societyId]="society.id"></jhi-analytics-page>
```

---

## 🛠 Conventions and Tips

- Always use `standalone: true`
- Use `SharedModule` for common pipes and components
- Organize your code into folders
- Keep HTML simple, logic in the component
- Use `scss` files to isolate component styling
- Follow `kebab-case` for file/folder names

---

(Backend Guide continues below...)

# 🧠 Developing in JHipster

## ☕ Backend Guide – Full Stack 101

This guide is for understanding how the backend of our JHipster app works. It explains how to add **API routes**, what **controllers**, **services**, **DTOs**, and **repositories** are, and how they all fit together.

---

## 🔁 The Backend Flow

Here’s the basic flow of data in the backend:

1. **Controller (also called Resource)**: Defines the route (URL) that frontend can call.
2. **Service**: Contains the business logic – what to do with data.
3. **Repository**: Talks directly to the database using JPA.
4. **DTO (Data Transfer Object)**: A clean version of the data that we send back to the frontend.

---

## 🌐 Step 1: Creating API Routes (Controllers)

**Controller = The file that handles HTTP requests**  
This lives in the `web/rest/` folder and is sometimes called a **resource** in JHipster.

📄 Example: `src/main/java/com/mycompany/myapp/web/rest/SocietyResource.java`

```java
@RestController
@RequestMapping("/api/societies")
public class SocietyResource {

  private final SocietyService societyService;

  public SocietyResource(SocietyService societyService) {
    this.societyService = societyService;
  }

  @GetMapping("/{id}/custom-info")
  public ResponseEntity<CustomSocietyDTO> getCustomSocietyInfo(@PathVariable Long id) {
    CustomSocietyDTO result = societyService.getCustomSocietyInfo(id);
    return ResponseEntity.ok(result);
  }
}

```

**What’s happening here:**

- `@RestController` tells Spring this class will handle web requests.
- `@RequestMapping("/api/societies")` sets the base URL path.
- `@GetMapping("/{id}/custom-info")` handles GET requests like `/api/societies/42/custom-info`.
- The function calls `societyService.getCustomSocietyInfo(id)` to get data.

---

## ⚙️ Step 2: Add Business Logic in a Service

**Service = The logic part**  
This is where we decide _how_ to get the data. Services live in `service/`.

📄 `src/main/java/com/mycompany/myapp/service/SocietyService.java`

```java
@Service
@Transactional
public class SocietyService {

  private final SocietyRepository societyRepository;

  public SocietyService(SocietyRepository societyRepository) {
    this.societyRepository = societyRepository;
  }

  public CustomSocietyDTO getCustomSocietyInfo(Long id) {
    Society society = societyRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Society not found"));

    CustomSocietyDTO dto = new CustomSocietyDTO();
    dto.setTitle(society.getTitle());
    dto.setEmail(society.getEmail());
    dto.setTagline(society.getTagline());

    return dto;
  }
}

```

**What’s happening here:**

- We ask the repository for a society.
- We create a new `CustomSocietyDTO` to return just what we need.
- We keep the controller simple and logic here.

---

## 🧱 Step 3: Create a DTO

**DTO = Data Transfer Object = a clean version of the entity sent to frontend**  
This lives in `service/dto/`.

📄 `src/main/java/com/mycompany/myapp/service/dto/CustomSocietyDTO.java`

```java
public class CustomSocietyDTO {

  private String title;
  private String email;
  private String tagline;

  // Getters and Setters
  public String getTitle() {
    return title;
  }

  public void setTitle(String title) {
    this.title = title;
  }

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  public String getTagline() {
    return tagline;
  }

  public void setTagline(String tagline) {
    this.tagline = tagline;
  }
}

```

**Why use DTOs?**

- Entities contain everything — including sensitive or unnecessary data.
- DTOs are lightweight and only include what the frontend needs.

---

## 🗃️ Step 4: Access the Database with a Repository

**Repository = Handles database operations like find, save, delete**  
Lives in the `repository/` folder and uses JPA.

📄 `src/main/java/com/mycompany/myapp/repository/SocietyRepository.java`

```java
public interface SocietyRepository extends JpaRepository<Society, Long> {
  List<Society> findByActiveTrue();

  @Query("select s from Society s where lower(s.title) like lower(concat('%', :keyword, '%'))")
  List<Society> searchByTitle(@Param("keyword") String keyword);
}

```

**How it works:**

- `JpaRepository` gives us ready-made methods like `findById`, `findAll`, `save`, and `delete`.
- You can also write custom queries using `@Query` and JPQL.

---

## 🧪 Optional: Writing Unit Tests

Tests for controller logic go in:

```
src/test/java/com/mycompany/myapp/web/rest/
```

You can test your service in:

```
src/test/java/com/mycompany/myapp/service/
```

Let me know if you want examples!

---

## ✅ Summary

| Layer      | Purpose                                | Folder        |
| ---------- | -------------------------------------- | ------------- |
| Controller | Defines API routes (GET, POST, etc.)   | `web/rest`    |
| Service    | Business logic and data transformation | `service`     |
| DTO        | Lightweight data format for frontend   | `service/dto` |
| Repository | Database access (read/write/query)     | `repository`  |

Want to create a new endpoint?

1. Add a function to `*Resource.java` under `web/rest`
2. Add logic to `*Service.java`
3. Create a new DTO if needed
4. Use the repository to fetch/save data

---

Let me know if you want a visual diagram version of this flow!

---

## 🌐 Calling Backend APIs from the Frontend

To communicate with the backend, we use Angular services that handle HTTP requests.

---

### 🧰 Step 1: Create a Service

Services are stored in:  
📁 `src/main/webapp/app/entities/<entity>/service/`

You can generate a new file manually, or copy an existing one and rename it.

📄 `society.service.ts`

```ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ISociety } from '../society.model';

@Injectable({ providedIn: 'root' })
export class SocietyService {
  private resourceUrl = 'api/societies';

  constructor(private http: HttpClient) {}

  // Example: Get all societies
  query(): Observable<ISociety[]> {
    return this.http.get<ISociety[]>(this.resourceUrl);
  }

  // Example: Get a custom route
  getCustomInfo(id: number): Observable<any> {
    return this.http.get<any>(`${this.resourceUrl}/${id}/custom-info`);
  }
}
```

---

### 🔁 Step 2: Use the Service in a Component

📄 In your component `.ts` file:

```ts
import { Component, effect, inject } from '@angular/core';
import { SocietyService } from '../service/society.service';
import { ISociety } from '../society.model';

@Component({
  standalone: true,
  selector: 'jhi-society-custom',
  templateUrl: './society-custom.component.html',
})
export class SocietyCustomComponent {
  private societyService = inject(SocietyService);

  society: ISociety | null = null;

  constructor() {
    this.societyService.getCustomInfo(42).subscribe(data => {
      this.society = data;
    });
  }
}
```

Now you can use the `society` variable in your HTML file:

```html
<h2 *ngIf="society">Welcome to {{ society.title }}</h2>
```

---

### ✅ Summary

| Task                  | Tool                         |
| --------------------- | ---------------------------- |
| Call backend API      | Use `HttpClient` in service  |
| Get data in component | Inject service + subscribe   |
| Use data in template  | Bind with `{{ }}` or `*ngIf` |

Always remember to:

- Use `inject(MyService)` in components instead of constructors
- Use `subscribe()` to get data from observables
- Handle loading and error states for better UX

---
