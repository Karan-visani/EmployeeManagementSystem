const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "rahul@company.com",
    password: "rahul123",
    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Login Page",
        taskDescription: "Design and develop responsive login page UI.",
        taskDate: "2026-05-10",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Fix Navbar Bug",
        taskDescription: "Resolve mobile navbar alignment issue.",
        taskDate: "2026-05-11",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Dashboard",
        taskDescription: "Add analytics cards to dashboard.",
        taskDate: "2026-05-05",
        category: "Development"
      }
    ]
  },
  {
    id: 2,
    firstName: "Priya",
    email: "priya@company.com",
    password: "priya123",
    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Landing Page",
        taskDescription: "Create modern landing page mockup.",
        taskDate: "2026-05-12",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Icons",
        taskDescription: "Design custom icons for app.",
        taskDate: "2026-05-06",
        category: "UI/UX"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Optimize Images",
        taskDescription: "Compress images for faster loading.",
        taskDate: "2026-05-04",
        category: "Optimization"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Build Footer",
        taskDescription: "Develop responsive footer section.",
        taskDate: "2026-05-13",
        category: "Development"
      }
    ]
  },
  {
    id: 3,
    firstName: "Amit",
    email: "amit@company.com",
    password: "amit123",
    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "API Integration",
        taskDescription: "Integrate employee API with frontend.",
        taskDate: "2026-05-14",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Database Setup",
        taskDescription: "Configure MongoDB database.",
        taskDate: "2026-05-03",
        category: "Database"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Authentication",
        taskDescription: "Implement JWT authentication.",
        taskDate: "2026-05-15",
        category: "Security"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Server Deployment",
        taskDescription: "Deploy backend server on cloud.",
        taskDate: "2026-05-01",
        category: "Deployment"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create REST APIs",
        taskDescription: "Build CRUD APIs for tasks.",
        taskDate: "2026-05-02",
        category: "Backend"
      }
    ]
  },
  {
    id: 4,
    firstName: "Neha",
    email: "neha@company.com",
    password: "neha123",
    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Testing Components",
        taskDescription: "Write unit tests for React components.",
        taskDate: "2026-05-16",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix CSS Issues",
        taskDescription: "Resolve spacing inconsistencies.",
        taskDate: "2026-05-07",
        category: "CSS"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Dark Mode",
        taskDescription: "Implement dark/light theme toggle.",
        taskDate: "2026-05-18",
        category: "Frontend"
      }
    ]
  },
  {
    id: 5,
    firstName: "Karan",
    email: "karan@company.com",
    password: "karan123",
    taskNumber: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Employee Dashboard",
        taskDescription: "Create dashboard for employees.",
        taskDate: "2026-05-20",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Task Card UI",
        taskDescription: "Design reusable task card component.",
        taskDate: "2026-05-08",
        category: "UI/UX"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Bug Investigation",
        taskDescription: "Investigate task filtering issue.",
        taskDate: "2026-05-06",
        category: "Debugging"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Performance Optimization",
        taskDescription: "Improve dashboard rendering speed.",
        taskDate: "2026-05-21",
        category: "Optimization"
      }
    ]
  }
]

const admin = [
  {
    id: 101,
    firstName: "Admin",
    email: "admin@company.com",
    password: "admin123"
  }
]
export const setLocalStorage = ()=>{
    localStorage.setItem("employees",JSON.stringify(employees))
    localStorage.setItem("admin",JSON.stringify(admin))
}

export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem("employees"))
    const admin = JSON.parse(localStorage.getItem("admin"))


    return {employees,admin};
}
