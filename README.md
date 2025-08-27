# Party Dish Selection App

A React Native app for selecting dishes for parties, allowing users to search, filter by category, and select dishes.

---

## Features

- **Search:** Search for dishes by name.
- **Category Tabs:** Filter dishes by `Starter`, `Main Course`, `Dessert`, `Sides`.
- **Veg / Non-Veg Toggle:** Filter main course dishes by type.
- **Selection:** Select multiple dishes and view total selected.
- **Dish Details Modal:** View dish description, ingredients, and image.
- **Responsive UI:** Works on small screens and tablets.

---


## Dataset

The app uses `dishes.json` in `src/data/`:

- `id`: Unique dish ID
- `name`: Dish name
- `type`: `VEG` or `NON_VEG`
- `mealType`: `STARTER`, `MAIN COURSE`, `DESSERT`, `SIDES`
- `dishType`: Subtype (e.g., `CURRY`)
- `description`: Dish description
- `image`: Image URL (optional)
- `ingredients`: Array of ingredients

> You can modify the dataset to add more dishes or change meal categories.

---

## Installation

1. Clone the repo:
   ```bash
   git clone <repo-url>
   cd <repo-folder>
Install dependencies:

npm install
# or
yarn install


Run the app:

npx react-native run-android
# or
npx react-native run-ios

Project Structure
src/
├── components/
│   ├── DishCard.tsx
│   └── Tabs.tsx
├── data/
│   └── dishes.json
├── navigation/
│   └── AppNavigator.tsx
└── screens/
    └── HomeScreen.tsx

Usage

Open the app.

Search for dishes using the search bar.

Switch tabs to filter by category (Starter, Main Course, Dessert, Sides).

Use Veg/Non-Veg toggle to filter main courses.

Select dishes by tapping on them.

Tap “Continue” in the bottom bar to proceed (you can add functionality for the next step).

Notes

All main functionality works with the dataset provided.

To add new dishes or modify categories, update dishes.json.

The app is designed to be responsive on different screen sizes.

License

MIT License


I can also **make a version with your current dataset pre-filled**, including 1 Starter, 1 Side, 1 Dessert, and the rest Main Course, 1 is non_veg and other are veg ready for testing.  

Do you want me to do that?