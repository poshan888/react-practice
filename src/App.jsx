import './App.css'
import ArrayMethods from './components/ArrayMethods'
import ArrayObject from './components/ArrayObject'
import Card from './components/Card'

function App() {
  const arrObj = [
    {
      "userImg": "https://i.pravatar.cc/150?img=1",
      "userName": "Aarav Sharma",
      "userProfile": "Senior Frontend Developer",
      "userDesc": "Aarav is a senior frontend developer with extensive experience in building scalable and accessible web applications. He specializes in modern JavaScript frameworks like React and focuses heavily on performance optimization, reusable component architecture, and design system implementation. Aarav enjoys collaborating closely with designers and backend engineers to deliver polished user experiences. He has mentored junior developers, conducted code reviews, and contributed to improving development workflows. Outside of work, he enjoys exploring new UI trends, writing technical blogs, and experimenting with animation libraries."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=2",
      "userName": "Priya Verma",
      "userProfile": "UI/UX Designer",
      "userDesc": "Priya is a creative UI/UX designer who is passionate about crafting intuitive and visually appealing digital products. She has worked on multiple enterprise and startup projects where she translated complex requirements into simple and elegant interfaces. Priya believes strongly in user-centered design and frequently conducts usability testing and research. She collaborates closely with frontend developers to ensure design feasibility and consistency. In her free time, she explores typography, color theory, and keeps herself updated with the latest design tools and trends."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=3",
      "userName": "Rohan Mehta",
      "userProfile": "Full Stack Engineer",
      "userDesc": "Rohan is a full stack engineer with hands-on experience across frontend and backend technologies. He has built RESTful APIs, integrated third-party services, and developed responsive interfaces using React. Rohan values clean code, testing, and maintainability, and often advocates best practices within his team. He enjoys solving complex problems and learning new technologies that improve product quality. Outside of development, he likes contributing to open-source projects and mentoring aspiring developers."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=4",
      "userName": "Neha Kapoor",
      "userProfile": "Product Manager",
      "userDesc": "Neha is an experienced product manager who bridges the gap between business goals and technical execution. She works closely with engineering, design, and marketing teams to define product roadmaps and deliver customer-focused solutions. Neha excels at requirement gathering, stakeholder communication, and prioritization. She believes in data-driven decisions and continuous feedback loops. In her spare time, she enjoys reading about product strategy, leadership, and emerging technologies."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=5",
      "userName": "Kunal Singh",
      "userProfile": "Frontend Engineer",
      "userDesc": "Kunal is a frontend engineer who enjoys building clean, responsive, and interactive user interfaces. He works primarily with HTML, CSS, JavaScript, and React, and has a strong interest in accessibility and cross-browser compatibility. Kunal is known for his attention to detail and eagerness to learn new tools. He regularly refactors legacy code and improves UI performance. Outside of work, he enjoys experimenting with side projects and learning about web animations."
    },

    {
      "userImg": "https://i.pravatar.cc/150?img=6",
      "userName": "Ananya Iyer",
      "userProfile": "Software Engineer",
      "userDesc": "Ananya is a software engineer with a strong foundation in frontend development and a growing interest in backend systems. She has worked on modular component-based architectures and enjoys writing maintainable and testable code. Ananya values teamwork and actively participates in sprint planning and retrospectives. She is always curious about improving user experience through better design and performance. Outside of work, she enjoys reading, sketching, and learning new programming concepts."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=7",
      "userName": "Vikram Rao",
      "userProfile": "Tech Lead",
      "userDesc": "Vikram is a tech lead with years of experience guiding teams to build high-quality software products. He focuses on architecture decisions, code quality, and mentoring developers. Vikram has worked extensively with React, cloud services, and CI/CD pipelines. He believes in empowering teams through clear communication and best practices. When not working, he enjoys reading about system design and leadership philosophies."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=8",
      "userName": "Sneha Patil",
      "userProfile": "QA Engineer",
      "userDesc": "Sneha is a QA engineer who ensures product stability and quality through thorough testing strategies. She has experience with manual testing, automation frameworks, and test case design. Sneha works closely with developers to catch issues early in the development cycle. She strongly believes that quality is a shared responsibility. Outside of work, she enjoys organizing processes and learning new testing tools."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=9",
      "userName": "Aditya Malhotra",
      "userProfile": "Backend Developer",
      "userDesc": "Aditya is a backend developer specializing in API development, database design, and server-side logic. He enjoys building reliable systems that scale efficiently. Aditya collaborates with frontend teams to ensure seamless data integration and performance. He values security, error handling, and documentation. In his free time, he explores cloud technologies and system optimization techniques."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=10",
      "userName": "Pooja Nair",
      "userProfile": "Content Strategist",
      "userDesc": "Pooja is a content strategist who creates clear and engaging digital content aligned with business goals. She works closely with design and product teams to ensure consistent messaging across platforms. Pooja enjoys researching user behavior and refining content for better engagement. She believes that good content improves overall user experience. Outside work, she enjoys writing and exploring storytelling formats."
    },

    {
      "userImg": "https://i.pravatar.cc/150?img=11",
      "userName": "Rahul Khanna",
      "userProfile": "DevOps Engineer",
      "userDesc": "Rahul is a DevOps engineer who focuses on automating deployments and maintaining reliable infrastructure. He has experience with cloud platforms, containerization, and monitoring tools. Rahul works closely with development teams to streamline workflows and improve system reliability. He values proactive problem-solving and documentation. In his free time, he enjoys learning about distributed systems and automation."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=12",
      "userName": "Ishita Roy",
      "userProfile": "Business Analyst",
      "userDesc": "Ishita is a business analyst who translates business requirements into actionable technical insights. She collaborates with stakeholders and development teams to ensure project alignment. Ishita is detail-oriented and enjoys working with data to uncover trends. She believes clear communication is key to successful delivery. Outside work, she enjoys reading and improving analytical skills."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=13",
      "userName": "Siddharth Jain",
      "userProfile": "Mobile App Developer",
      "userDesc": "Siddharth is a mobile app developer with experience building cross-platform applications. He enjoys working on performance optimization and user-friendly interfaces. Siddharth collaborates with designers and backend engineers to deliver smooth mobile experiences. He is passionate about clean architecture and reusable components. In his spare time, he explores new mobile technologies."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=14",
      "userName": "Meera Kulkarni",
      "userProfile": "HR Manager",
      "userDesc": "Meera is an HR manager who focuses on building positive workplace culture and talent development. She works closely with leadership to improve hiring processes and employee engagement. Meera believes in transparent communication and continuous feedback. She enjoys helping teams grow and succeed. Outside of work, she enjoys reading about organizational psychology."
    },
    {
      "userImg": "https://i.pravatar.cc/150?img=15",
      "userName": "Arjun Patel",
      "userProfile": "Data Analyst",
      "userDesc": "Arjun is a data analyst who enjoys turning raw data into meaningful insights. He works with dashboards, reports, and data visualization tools to support business decisions. Arjun collaborates with product and marketing teams to track performance metrics. He values accuracy and clarity in data presentation. In his free time, he explores new analytical tools."
    }
  ]
  // console.log(arrObj.userName);
  
  return (
    <>
      {/* <ArrayMethods /> */}
      <div className='parent'>
        {arrObj.map(function(elem) {
          return <Card userName={elem.userName} userProfile={elem.userProfile} userImg={elem.userImg} userDesc={elem.userDesc} />
        })
      }
      </div>
    </>
  )
}

export default App
