# People Management Application

A Single Page Application (SPA) built with Angular 8 to manage a list of people. This application provides three main views:
- **List all people** - View all people in a table format
- **Edit a person** - Create or update person details
- **Delete a person** - Remove a person from the list

## Features

- ✅ List all people with details (ID, Name, Email, Phone, Age)
- ✅ Edit existing person information
- ✅ Create new person
- ✅ Delete person with confirmation
- ✅ Responsive design
- ✅ Error handling and loading states
- ✅ RESTful API integration

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 10.x or higher)
- **npm** (version 6.x or higher) or **yarn**
- **Angular CLI** (version 8.x)

## Installation

1. **Install Angular CLI globally** (if not already installed):
   ```bash
   npm install -g @angular/cli@8
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

## Mock API Server

A mock REST API server is included in the `server/` directory for testing purposes. This server provides all the required endpoints with in-memory data storage.

### Starting the Mock API Server

1. **Navigate to the server directory**:
   ```bash
   cd server
   ```

2. **Install server dependencies** (first time only):
   ```bash
   npm install
   ```

3. **Start the API server**:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:3000` and provide endpoints at `http://localhost:3000/api/people`

### Using Your Own API

If you have your own backend API, update the configuration:

1. Open `src/environments/environment.ts`
2. Update the `apiUrl` property with your REST API base URL:
   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'http://your-api-url.com/api' // Update this
   };
   ```

## API Endpoints Expected

The application expects the following REST API endpoints:

- `GET /api/people` - Get all people
- `GET /api/people/:id` - Get a person by ID
- `POST /api/people` - Create a new person
- `PUT /api/people/:id` - Update a person
- `DELETE /api/people/:id` - Delete a person

### Person Model Structure

```typescript
{
  id?: number;
  name: string;      // Required
  email: string;     // Required
  phone?: string;    // Optional
  age?: number;      // Optional
}
```

## Running the Application

### Step 1: Start the API Server

In a terminal, start the mock API server:
```bash
cd server
npm start
```

The API server will run on `http://localhost:3000`

### Step 2: Start the Angular Application

In a **separate terminal**, start the Angular development server:
```bash
npm start
```
or
```bash
ng serve
```

**Note:** If you're using Node.js v17+, the start script automatically includes the required compatibility flags.

### Step 3: Open in Browser

Open your browser and navigate to:
```
http://localhost:4200
```

The application will automatically reload if you change any of the source files.

**Important:** Both servers must be running simultaneously:
- API Server: `http://localhost:3000` (for backend)
- Angular App: `http://localhost:4200` (for frontend)

## Building for Production

To build the application for production:

```bash
ng build --prod
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── person-list/          # List all people component
│   │   └── person-edit/          # Edit/Create person component
│   ├── models/
│   │   └── person.model.ts       # Person interface
│   ├── services/
│   │   └── person.service.ts     # API service
│   ├── app.component.ts          # Root component
│   ├── app.module.ts             # Root module
│   └── app-routing.module.ts     # Routing configuration
├── environments/
│   ├── environment.ts            # Development environment
│   └── environment.prod.ts       # Production environment
├── index.html
├── main.ts
├── polyfills.ts
└── styles.css
```

## Usage

### Viewing People List
- Navigate to the "People List" page from the navigation menu
- All people will be displayed in a table format
- Each row has Edit and Delete buttons

### Adding a New Person
1. Click "Add New Person" in the navigation menu
2. Fill in the required fields (Name and Email)
3. Optionally add Phone and Age
4. Click "Create" to save

### Editing a Person
1. From the People List, click the "Edit" button on any person
2. Modify the fields as needed
3. Click "Update" to save changes

### Deleting a Person
1. From the People List, click the "Delete" button on any person
2. Confirm the deletion in the popup dialog
3. The person will be removed from the list

## Technologies Used

- **Angular 8** - Frontend framework
- **TypeScript** - Programming language
- **RxJS** - Reactive programming
- **Angular Router** - Routing and navigation
- **Angular HttpClient** - HTTP client for API calls
- **Angular Forms** - Form handling

## Browser Support

This application supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### API Connection Issues
- Ensure your REST API server is running
- Verify the API URL in `environment.ts` is correct
- Check browser console for CORS errors
- Make sure the API endpoints match the expected structure

### Installation Issues
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Ensure Node.js version is 10.x or higher

## License

This project is created for demonstration purposes.

## Author

Created as part of Angular 7/8 test task.

