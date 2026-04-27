# User Profile Manager (useImmer)

##  Overview
This project is a React application built with Vite that demonstrates how to manage complex, nested state using the `useImmer` hook. It allows users to create, edit, and delete user profiles while keeping the code clean and easy to maintain.
YouTube Link: https://youtu.be/zLVdKxKvJSc
---

## Features

- **Multiple User Profiles**
  - Select existing users from a dropdown
  - Create new users with “+ New User”
  - Delete users with a dedicated button

- **Editable Fields**
  - Name (letters only, max 30 characters)
  - Phone (numbers only, max 10 digits)
  - Address

- **Validation & Feedback**
  - Real-time input validation
  - Green checkmarks for valid inputs
  - Red error messages for invalid inputs

- **Newsletter Toggle**
  - Custom animated switch
  - Smooth sliding interaction

- **Modern UI**
  - Light blue theme
  - Centered card layout
  - Styled inputs and buttons
  - Responsive and clean design

- **State Management with useImmer**
  - Simplifies updates to deeply nested state
  - Allows direct mutation of a draft state
  - Keeps React state immutable under the hood

---

## Technologies Used

- React
- Vite
- Immer
- use-immer

---

## Installation & Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd user-profile-immer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open in browser:
   ```
   http://localhost:5173
   ```

---

## Project Structure

```
src/
 ├── App.jsx
 ├── UserProfileWithImmer.jsx
 └── main.jsx
```

---

## How It Works

- The app stores all users inside a single state object:
  ```js
  {
    selectedUserIndex: number,
    users: [ ...userObjects ]
  }
  ```

- `useImmer` allows direct updates like:
  ```js
  draft.users[index].name = value;
  ```

- React automatically handles immutability behind the scenes.

---

## Learning Objectives

- Understand and use `useImmer` for state management
- Work with nested objects and arrays in React
- Implement controlled form inputs
- Add validation and user feedback
- Build a clean and interactive UI

---

## Notes

- Input validation prevents invalid data from being entered
- At least one user must always exist
- UI updates instantly as state changes

---

## License

This project is for educational purpose


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
