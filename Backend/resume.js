// ✏️ EDIT THIS FILE with your real resume info
const RESUME = {
    name: "Pavithran Gnanasekaran",
    title: "Software Engineer",
    email: "pavithrangnanasekaran@gmail.com",
    phone: "+1 7169486114",
    location: "Buffalo, New York",
    linkedin: "https://www.linkedin.com/in/pavithran-gnanasekaran/ ",
    github: "https://github.com/PAVITHRAN2003",
  
    summary:
      "Software Engineer with MS in Computer Science specializing in AI/ML with strong experience in RAG systems, distributed AI pipelines, and full-stack AI engineering. Built production-grade systems using LLMs, LangChain, Docker, Kubernetes, and FastAPI, including research and industry deployments in medical AI, retrieval systems, and large-scale data pipelines. Over one year of experience in industry working with RAG systems, distributed AI pipelines, and full-stack AI engineering.",
    
      education: [
        {
          degree: "Master of Science in Computer Science (AI & ML)",
          school: "State University of New York at Buffalo",
          year: "Aug 2024 – Dec 2025",
          gpa: "",
          coursework: [
            "Data Structures & Algorithms",
            "Machine Learning",
            "Deep Learning",
            "Computer Vision",
            "Database Systems",
            "Computer Networks & Security",
            "Distributed Systems",
            "Operating Systems",
            "Natural Language Processing"
          ],
        },
      ],
  
      experience: [
        {
          title: "Software Engineer",
          company: "Alvora AI",
          location: "Dover, Delaware",
          duration: "Aug 2025 – Present",
          bullets: [
            "Built RAG chatbot using LLM retrieval pipeline, validated on 200 test queries improving relevance by 40%",
            "Engineered mentor-matching system using cosine similarity + Elasticsearch reducing matching time from 8s to 2.8s",
            "Optimized prompt pipelines and containerized Django services with Docker/Kubernetes reducing setup time to under 2 minutes",
            "Developed Django frontend for user onboarding and secure data storage managing 250+ users and mentors"
          ],
        },
        {
          title: "Research Assistant",
          company: "University at Buffalo",
          location: "Buffalo, New York",
          duration: "May 2025 – Present",
          bullets: [
            "Built 16-node multi-agent pipeline on HPC cloud for Explainable Medical AI achieving 90% report accuracy",
            "Deployed real-time RAG application via REST API and Hugging Face using Docker/Kubernetes reducing latency by 30%",
            "Designed GraphRAG reasoning engine using LangChain/LangGraph and Neo4j improving retrieval precision by 40%"
          ],
        },
        {
          title: "Software Engineer – AI & Infra Platforms",
          company: "University at Buffalo – Office of Academic Affairs",
          location: "Buffalo, New York",
          duration: "Jan 2025 – May 2025",
          bullets: [
            "Built N8N-based agentic workflows for DB querying and outreach automation processing 2700+ LinkedIn/email leads",
            "Designed Spark, Kafka, Airflow pipelines reducing ingestion lag from 6 hours to 90 minutes",
            "Optimized PostgreSQL queries reducing execution time from 4.2s to 0.8s",
            "Monitored Kubernetes microservices on AWS EKS achieving 99% uptime"
          ],
        },
      ],
  
      skills: {
        languages: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript", "SQL", "Ruby", "C#"],
        frameworks: ["React", "Node.js", "Django", "FastAPI", "Flask", "Express", "Tailwind CSS", "Angular"],
        tools: ["Docker", "Kubernetes", "AWS", "GCP", "Kafka", "Terraform", "Git", "Linux", "Jira", "Bash"],
        concepts: ["RAG", "LangChain", "LangGraph", "System Design", "Distributed Systems", "CI/CD", "Agile", "DSA"]
      },
  
      projects: [
        {
          name: "TaskFlow Pro – Full Stack Task Management",
          description:
            "Full-stack React + FastAPI + MongoDB task management system with JWT authentication, AI chat assistant, and email notifications.",
          tech: ["React", "FastAPI", "MongoDB", "Docker", "Vercel", "Render"],
        },
        {
          name: "SSD Failure Detection using LSTM Autoencoders",
          description:
            "LSTM-based anomaly detection system trained on 3.1M SMART records achieving 98% failure recall.",
          tech: ["PyTorch", "LSTM", "Pandas", "ML"],
        },
        {
          name: "BART + RAG Text Summarization System",
          description:
            "NLP system combining BART and retrieval augmentation for long document summarization with FastAPI deployment.",
          tech: ["BART", "RAG", "FastAPI", "PyTorch"],
        },
      ],
  
      achievements: [
        "IEEE CogMI 2025 First Author – Self-Supervised MRI Representation Learning",
        "Built production RAG systems with 40%+ improvement in retrieval accuracy",
        "Deployed distributed AI systems on Kubernetes and AWS",
        "Optimized enterprise-scale data pipelines reducing latency by up to 80%"
      ],
  
    interests: ["AI/ML research", "RAG systems", "Distributed systems", "Open source", "Hiking", "Side projects"],
    };
  
  module.exports = RESUME;

