import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.jpg";

export const HERO_CONTENT = `I am a Full Stack Developer with expertise in Java, Spring Boot, ReactJS, MySQL, PostgreSQL, Tailwind CSS, and Bootstrap. Passionate about building scalable, high-performance web applications, I have hands-on experience in backend development, frontend technologies, RESTful APIs, and database management. With a strong foundation in clean coding, problem-solving, and modern development practices, I strive to create efficient, user-friendly, and industry-standard solutions.`;

export const ABOUT_TEXT = `I am a Full Stack Developer proficient in Java, Spring Boot, ReactJS, MySQL, PostgreSQL, Tailwind CSS, and Bootstrap, TailwindCss capable of building scalable, responsive, and efficient web applications. building few projects like Ecommerce web application, Movie Application, Banking Referral Application etc. its give me hands-on experience in backend and frontend technologies, RESTful APIs, database management, and modern UI frameworks. Skilled in developing clean, maintainable, and industry-standard applications, with a strong understanding of software development life cycle (SDLC), version control (Git), and deployment strategies. Passionate about writing optimized code and solving complex problems efficiently.`;

export const EXPERIENCES = [
  {
    year: "Feb 2025 - March 2025 - Completed",
    role: "Java Developer Intern",
    company: "Hulk Hire Tech",
    description: `Worked as part of the backend team to develop and maintain a robust payment processing system using Java and Spring Boot Integrated Stripe PSP (Payment Service Provider) to enable secure and reliable third-party transactions. Designed and implemented RESTful APIs for handling payment workflows, transaction validation, and error handling. Ensured data integrity, secure communication, and compliance with payment processing standards`,
    technologies: ["Java","SpringBoot","MySQL","RestAPI"],
  },
];

export const PROJECTS = [
  {
    title: "Portfolio Website",
    image: project1,
    description:
      "A responsive and modern portfolio website built using ReactJS and TailwindCSS. It showcases personal information, skills, projects, and contact details. The website features smooth navigation, dynamic content rendering, and a clean, minimalist design for a seamless user experience.",
    technologies: ["HTML", "CSS", "React", "Javascript", "TailwindCSS"],
  },
  {
    title: "Movie Rating Web Application",
    image: project2,
    description:
      "A dynamic Movie Web Application using React. It allows users to browse movies, search movies , and view trailer. The platform provides a user-friendly interface with real-time data handling.",
    technologies: ["ReactJs"],
  },
  
  {
    title:"Ecommerce Web Application",
    image:project3,
    description:
    "Developed a full-stack eCommerce application supporting features like user registration/login, product listing, shopping cart, order placement, and payment integration Built secure backend APIs using Spring Boot handling product management, order processing, user authentication (JWT), and role-based access control. Designed a responsive frontend with React, allowing users to browse products, add to cart, manage checkout, and track orders Integrated MySQL database for storing user, product, and order details efficiently. Implemented RESTful services, error handling, and form validations for a seamless user experience.Used Git for version control and followed best practices in modular coding, testing, and API documentation.",
     technologies: ["Spring Boot, ReactJs, MYSQL","RestAPI","POSTMAN","TailwindCSS"],
  },
  {
    title:"Banking Referal Application",
    image:project4,
    description:"Developed a secure and user-friendly Banking Referral System enabling users to sign up using referral codes and earn credit rewards. Designed and implemented backend services with Spring Boot to handle referral logic, user registration, authentication (JWT), and credit transactions. Created a React-based frontend with features such as user dashboard, referral link generation, credit history tracking, and credit transfer. Built relational database models in MySQL to manage users, referrals, and transaction data with integrity and performance. Integrated role-based access control and ensured secure API communication. Focused on code modularity, clean architecture, and real-time data updates to enhance user experience and maintainability.",
    technologies: ["Spring Boot, ReactJs, MYSQL","RestAPI","POSTMAN","TailwindCSS"],
  }
];

export const CONTACT = {
  address: "Pune, Maharashtra, India",
  phoneNo: "+91 9309416317",
  email: "dnyaneshwarrasal9089@gmail.com",
};


