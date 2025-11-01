export const students = [
  { id: 1, name: "Himanshu Jha" },
  { id: 2, name: "Riya Sharma" },
  { id: 3, name: "Aarav Patel" },
  { id: 4, name: "Student 4" },
  { id: 5, name: "Student 5" },
  { id: 6, name: "Student 6" },
  { id: 7, name: "Student 7" },
  { id: 8, name: "Student 8" },
  { id: 9, name: "Student 9" },
  { id: 10, name: "Student 10" },
];

export const assignmentsData = [
  {
    id: 1,
    title: "React Basics",
    description: "Build a simple counter app using useState.",
    dueDate: "2025-11-05",
    link: "https://drive.google.com/",
    // submissions: map studentId -> boolean
    submissions: { 1: false, 2: true, 3: false, 4: false, 5: false, 6: false, 7:false,8:false,9:false,10:false },
  },
  {
    id: 2,
    title: "Tailwind Layout",
    description: "Design a responsive card grid using Tailwind CSS.",
    dueDate: "2025-11-07",
    link: "https://drive.google.com/",
    submissions: { 1: false, 2: false, 3: false,4:false,5:false,6:false,7:false,8:false,9:false,10:false },
  },
  {
    id: 3,
    title: "Hooks Practice",
    description: "Create a todo app using useEffect and localStorage.",
    dueDate: "2025-11-10",
    link: "https://drive.google.com/",
    submissions: { 1: false, 2: true, 3: false,4:false,5:false,6:false,7:false,8:false,9:false,10:false },
  },
];

export default assignmentsData;
