# Task Manager React Application

This is a simple Task Manager application built with React and TypeScript. It allows users to manage tasks by adding, updating, deleting, and toggling their completion status.

## Project Structure

```
task-manager-react
├── public
│   └── index.html          # Main HTML file for the application
├── src
│   ├── components
│   │   ├── TaskForm.tsx    # Component for adding/updating tasks
│   │   ├── TaskTable.tsx    # Component for displaying the list of tasks
│   │   └── TaskRow.tsx      # Component for rendering a single task row
│   ├── types
│   │   └── Task.ts          # TypeScript interface for task structure
│   ├── App.tsx              # Main application component
│   └── index.tsx            # Entry point of the React application
├── package.json             # npm configuration file
├── tsconfig.json            # TypeScript configuration file
└── README.md                # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd task-manager-react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the application:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the application.

## Usage

- Use the form to add new tasks by entering the task name, type, start date, and end date.
- Click "Save" to add the task to the list.
- Each task can be marked as completed or pending, edited, or deleted using the respective buttons in the task table.

## Technologies Used

- React
- TypeScript
- HTML
- CSS

## License

This project is licensed under the MIT License.