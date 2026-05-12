# Practice Challenge: Toy Tales

You've got a friend in need! Again!

Andy has misplaced of his toys (again) and need your help to organize them.

## Overview

Toy Tales is a React application that allows users to view, create, like, and delete toys. The application is fully connected to a backend API (json-server) that provides persistent data storage.

## Features

- **Display All Toys**: View all toys from the database when the application loads
- **Create New Toys**: Add new toys using the form with a name and image URL
- **Like Toys**: Increase a toy's like count by clicking the "Like <3" button
- **Donate (Delete) Toys**: Remove toys from the collection by clicking the "Donate to GoodWill" button

## Setup

All the information about Andy's toys can be found in the `db.json` file. We'll
be using `json-server` to create a RESTful API for our database.

Run `npm install` to install our dependencies.

Then, run `npm run server` to start up `json-server` on `http://localhost:3001`.

In another terminal tab, run `npm run dev` to start up our React app at `http://localhost:5173`.

In a third terminal tab, run `npm run test` to run the test suite.

## Component Architecture

### App Component
The main component that manages the application state:
- Stores the array of toys in state
- Manages form visibility
- Handles CRUD operations through callback functions
- Fetches all toys from the backend on component mount using `useEffect`

### ToyContainer Component
Renders a collection of toy cards:
- Maps over the toys array and creates a ToyCard for each toy
- Passes callback functions down to child components

### ToyCard Component
Displays individual toy information and interaction buttons:
- Shows toy name, image, and like count
- Implements like functionality (PATCH request)
- Implements delete functionality (DELETE request)
- Updates parent state after successful API calls

### ToyForm Component
Handles toy creation:
- Manages form input state
- Makes POST request to create a new toy with initial likes set to 0
- Resets form after successful submission
- Closes form and updates parent state

## API Endpoints

- `GET /toys` - Fetch all toys
- `POST /toys` - Create a new toy (requires `name`, `image`, and `likes` properties)
- `PATCH /toys/:id` - Update a toy's likes count (requires `likes` in request body)
- `DELETE /toys/:id` - Delete a toy by ID

## Implementation Details

### Deliverables

- ✅ _When our application loads_, make a GET request to `/toys` to fetch the toy
  array. The data is stored in the App component state and rendered through the component tree.

- ✅ _When the `ToyForm` is submitted_, make a POST request to `/toys` to save a
  new toy to the server. The new toy is added to the application state and renders immediately.

- ✅ _When the `Donate to Goodwill` button is clicked_, make a DELETE request to
  `/toys/:id` to delete the toy from the server. The ToyCard is removed from the DOM.

- ✅ _When the like button is clicked_, make a PATCH request to `/toys/:id` with
  the new number of likes to update the toy on the server. The DOM updates to reflect the new like count while maintaining toy order.

## Test Coverage

All deliverable features are covered by the test suite:
- Display all toys on startup
- Create new toys upon form submission
- Delete toys when donate button is clicked
- Increment likes when like button is clicked

Run `npm run test` to execute the test suite.
