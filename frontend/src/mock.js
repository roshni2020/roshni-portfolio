// Mock data for Roshni's AI Engineer Portfolio

export const profileData = {
  name: "Roshni Kobula Raja",
  title: "AI Engineer | MS in Computer Science",
  location: "Binghamton, NY",
  email: "rkobularaja@binghamton.edu",
  phone: "607-297-9724",
  linkedin: "https://www.linkedin.com/in/roshni-kobula-raja",
  github: "https://github.com/roshni2020",
  resumeUrl: "https://customer-assets.emergentagent.com/job_56a827f4-d036-4fc7-b821-4989ca6d4e4c/artifacts/ylltq3dm_Roshni_Resume%283%29.pdf",
  summary: "Computer Science graduate student focused on AI, machine learning, and large language model applications. Hands-on experience with NLP pipelines, embeddings, and model deployment using Python, scikit-learn, and OpenAI APIs. Currently pursuing MS in Computer Science at Binghamton University with interests in AI/ML engineering, data analytics, and LLM-focused development."
};

export const education = [
  {
    school: "Binghamton University, SUNY",
    degree: "Master of Science in Computer Science",
    duration: "Expected May 2026",
    gpa: "3.15/4.00",
    coursework: ["Design & Analysis of Algorithm", "Systems Programming", "Mobile System Security", "Intro to AI", "Data Mining"]
  },
  {
    school: "Rajalakshmi Engineering College, Chennai, India",
    degree: "Bachelor of Technology in Information Technology",
    duration: "May 2024",
    gpa: "3.45/4.00",
    coursework: ["Data Structures and Algorithms", "Computer Networks", "Database Management System", "Operating Systems"]
  }
];

export const experience = [
  {
    company: "Kanini",
    role: "Data Analyst Intern",
    duration: "Aug 2023 - Dec 2023",
    location: "Chennai, India",
    responsibilities: [
      "Designed and deployed RESTful NLP pipelines using Flask, OpenAI embeddings, and BERTopic to extract hidden topics and patterns from large text datasets, enabling enhanced decision-making for content analysis.",
      "Built a full-stack ML-powered web app using Django and Flask, integrating an SVM-based text classifier and BERT topic model for real-time text analysis, reducing manual text classification efforts by 40%."
    ],
    tech: ["Flask", "Django", "OpenAI", "BERTopic", "SVM", "BERT", "NLP"]
  },
  {
    company: "University of Texas at Dallas",
    role: "AI/ML Intern",
    duration: "Jun 2022 - Aug 2022",
    location: "Dallas, TX",
    responsibilities: [
      "Worked on ML research involving audio feature extraction and classification using Python, Librosa, NumPy, and scikit-learn.",
      "Developed a music genre classification model using KNN and extracted MFCC audio features with Librosa and NumPy, achieving 82% accuracy on the GTZAN dataset through hyperparameter tuning and model evaluation with scikit-learn."
    ],
    tech: ["Python", "Librosa", "NumPy", "scikit-learn", "KNN", "MFCC"]
  }
];

export const projects = [
  {
    id: 1,
    name: "CS Career Pathway Explorer",
    type: "Independent Project",
    duration: "Aug 2025 - Present",
    status: "In Development",
    problem: "Students struggle to align their skills and interests with appropriate computer science career tracks, leading to suboptimal career choices and skill development.",
    approach: "Building a recommendation engine that uses fine-tuned LLMs and rule-based logic to analyze student profiles and suggest personalized CS career pathways.",
    implementation: [
      "Prototyping recommendation engine with fine-tuned LLMs for skill-to-career matching",
      "Implementing rule-based logic to complement ML predictions",
      "Building FastAPI backend with MongoDB for user data persistence",
      "Developing responsive React.js frontend with Tailwind CSS",
      "Planning AWS Lambda integration for serverless compute",
      "Designing authentication flow with AWS Cognito"
    ],
    tech: ["OpenAI GPT", "AWS Lambda", "API Gateway", "Cognito", "S3", "MongoDB", "FastAPI", "React.js", "Tailwind CSS", "Sentence Transformers"],
    results: "Currently in prototype phase with core recommendation logic under development.",
    learnings: "Exploring LLM fine-tuning techniques, serverless architecture patterns, and hybrid ML-rule based systems for improved accuracy.",
    github: "https://github.com/roshni2020",
    featured: true
  },
  {
    id: 2,
    name: "AI-Driven Sentiment Analysis on Warzone Tweets",
    type: "Group Project",
    duration: "Dec 2024 - Mar 2025",
    status: "Completed",
    problem: "Need to track real-time public opinion and sentiment trends regarding the Russia-Ukraine conflict through social media analysis.",
    approach: "Built a multi-model sentiment classifier using TF-IDF vectorization and ensemble of classical ML algorithms to analyze tweet sentiment polarity.",
    implementation: [
      "Collected and preprocessed tweets using Twitter API",
      "Applied VADER sentiment analyzer for initial labeling",
      "Engineered features using TF-IDF vectorization",
      "Trained multiple classifiers: Logistic Regression, Random Forest, Naive Bayes",
      "Performed hyperparameter tuning to optimize model performance",
      "Deployed interactive Streamlit dashboard for real-time sentiment tracking",
      "Serialized models using Pickle for production deployment"
    ],
    tech: ["Twitter API", "VADER", "TF-IDF", "Logistic Regression", "Random Forest", "Naive Bayes", "Streamlit", "Pickle", "Python"],
    results: "Achieved 94% accuracy on test set. Dashboard successfully tracks sentiment polarity trends over time, enabling real-time public opinion analysis.",
    learnings: "Gained experience with social media data pipelines, handling noisy text data, model comparison and selection, and building production-ready ML dashboards.",
    github: "https://github.com/roshni2020",
    featured: true
  },
  {
    id: 3,
    name: "Anomaly Detection System for CCTV Footage",
    type: "Independent Project",
    duration: "Feb 2024 - May 2024",
    status: "Completed",
    problem: "Manual monitoring of CCTV footage for suspicious activities like shoplifting and loitering is time-consuming and error-prone.",
    approach: "Developed an LSTM-based deep learning model to automatically detect temporal anomalies in surveillance video streams.",
    implementation: [
      "Collected and annotated surveillance video dataset",
      "Extracted temporal features from video frame sequences",
      "Designed LSTM architecture to capture sequential patterns",
      "Trained model to distinguish normal behavior from anomalies (shoplifting, loitering)",
      "Optimized inference pipeline for real-time processing",
      "Deployed system via Streamlit with alert mechanism",
      "Implemented 2.5-second average processing time per video segment"
    ],
    tech: ["Python", "LSTM", "TensorFlow/Keras", "OpenCV", "Streamlit", "Pickle", "NumPy"],
    results: "Achieved 92% accuracy with 2.5-second average processing time. System successfully deployed with real-time anomaly alerts.",
    learnings: "Deep dive into temporal modeling with LSTMs, video processing pipelines, real-time inference optimization, and handling imbalanced datasets.",
    github: "https://github.com/roshni2020",
    featured: true
  }
];

export const skills = {
  languages: ["Python", "C", "C++", "SQL", "R", "HTML/CSS"],
  aiml: ["Pandas", "NumPy", "Scikit-Learn", "MATLAB", "OpenCV", "LLMs (BERT, OpenAI)", "NLP", "TensorFlow/Keras"],
  cloud: ["AWS (Lambda, S3, Cognito, API Gateway)", "GCP", "GitHub"],
  tools: ["Flask", "FastAPI", "Django", "Streamlit", "Tailwind CSS", "REST APIs"],
  specializations: ["Data Analysis", "Model Evaluation", "Prompt Engineering", "API Integration", "Robotic Process Automation"]
};

export const certifications = [
  {
    name: "Data Science and Machine Learning",
    issuer: "Professional Certification",
    date: "2024"
  }
];

export const interests = [
  "Building production-ready ML systems",
  "Large Language Model applications and fine-tuning",
  "NLP pipeline optimization",
  "Real-time inference systems",
  "Hybrid ML and rule-based approaches"
];

export const currentFocus = [
  "Advanced LLM techniques and prompt engineering",
  "Cloud-native ML deployment patterns",
  "Scalable data processing pipelines",
  "Applied AI research in recommendation systems"
];

// Chatbot mock responses
export const chatbotResponses = {
  greeting: [
    "Hi! I'm Roshni's AI assistant. I can answer questions about her background, skills, projects, and experience. What would you like to know?",
    "Hello! I'm here to help you learn more about Roshni's AI engineering background. Feel free to ask about her projects, skills, or experience."
  ],
  skills: [
    "Roshni has strong technical skills including Python, C, C++, SQL, and R. In AI/ML, she's experienced with Pandas, NumPy, Scikit-Learn, OpenCV, and LLMs like BERT and OpenAI models. She also has cloud experience with AWS (Lambda, S3, Cognito) and GCP.",
    "Her core competencies include NLP, machine learning model development, data analysis, API integration, and prompt engineering. She's worked with frameworks like Flask, FastAPI, Django, and Streamlit."
  ],
  projects: [
    "Roshni has worked on three major projects: 1) CS Career Pathway Explorer - an LLM-based recommendation engine (in progress), 2) AI-Driven Sentiment Analysis on Warzone Tweets achieving 94% accuracy, and 3) Anomaly Detection System for CCTV Footage using LSTM with 92% accuracy.",
    "Her most recent project is the CS Career Pathway Explorer, which uses fine-tuned LLMs and AWS services to recommend personalized CS career paths. She's also built a sentiment analysis system for tweets and an LSTM-based anomaly detection system for surveillance footage."
  ],
  experience: [
    "Roshni has internship experience at Kanini (Data Analyst Intern, Aug-Dec 2023) where she built NLP pipelines and ML-powered web apps, and at UT Dallas (AI/ML Intern, Jun-Aug 2022) where she worked on audio classification achieving 82% accuracy.",
    "At Kanini, she deployed RESTful NLP pipelines using Flask, OpenAI embeddings, and BERTopic, and built an SVM-based text classifier that reduced manual classification by 40%. At UT Dallas, she developed a music genre classifier using KNN and MFCC features."
  ],
  education: [
    "Roshni is currently pursuing a Master of Science in Computer Science at Binghamton University (expected May 2026, GPA: 3.15/4.00). She completed her Bachelor of Technology in Information Technology from Rajalakshmi Engineering College, India in May 2024 (GPA: 3.45/4.00).",
    "Her graduate coursework includes Design & Analysis of Algorithms, Systems Programming, Mobile System Security, Intro to AI, and Data Mining. Her undergraduate foundation covers Data Structures, Computer Networks, DBMS, and Operating Systems."
  ],
  contact: [
    "You can reach Roshni at rkobularaja@binghamton.edu or roshnikobula2020@gmail.com. She's also on LinkedIn (linkedin.com/in/roshni-kobula-raja) and GitHub (github.com/roshni2020). Her phone number is 607-297-9724.",
    "The best way to contact Roshni is via email at rkobularaja@binghamton.edu. You can also connect with her on LinkedIn or check out her projects on GitHub at github.com/roshni2020."
  ],
  llm: [
    "Roshni has hands-on experience with Large Language Models including OpenAI's GPT models and BERT. She's built NLP pipelines using OpenAI embeddings, worked with BERTopic for topic modeling, and is currently developing an LLM-based recommendation system with fine-tuning techniques.",
    "Her LLM experience includes API integration with OpenAI, prompt engineering, and applying transformer models like BERT for text classification and topic extraction in production environments."
  ],
  deployment: [
    "Roshni has deployed multiple ML systems including Streamlit dashboards for sentiment analysis and anomaly detection. She's experienced with FastAPI for backend services, and is working with AWS services like Lambda, S3, and Cognito for cloud deployment.",
    "She's built production-ready systems including a full-stack ML web app with Django/Flask that reduced manual work by 40%, and real-time inference systems with 2.5-second processing time for video analysis."
  ],
  default: [
    "I can help you learn about Roshni's skills, projects, experience, education, or how to contact her. What specific area are you interested in?",
    "That's an interesting question! I'd recommend checking the relevant sections of the portfolio or reaching out to Roshni directly at rkobularaja@binghamton.edu for detailed discussions."
  ]
};

// Simple keyword matching for chatbot
export const getChatbotResponse = (userMessage) => {
  const message = userMessage.toLowerCase();
  
  if (message.match(/hello|hi|hey|greetings/)) {
    return chatbotResponses.greeting[Math.floor(Math.random() * chatbotResponses.greeting.length)];
  }
  
  if (message.match(/skill|technology|tech stack|programming|language|framework/)) {
    return chatbotResponses.skills[Math.floor(Math.random() * chatbotResponses.skills.length)];
  }
  
  if (message.match(/project|work|built|developed|portfolio/)) {
    return chatbotResponses.projects[Math.floor(Math.random() * chatbotResponses.projects.length)];
  }
  
  if (message.match(/experience|intern|job|work|company|kanini|dallas|texas/)) {
    return chatbotResponses.experience[Math.floor(Math.random() * chatbotResponses.experience.length)];
  }
  
  if (message.match(/education|degree|university|college|study|course|binghamton|gpa/)) {
    return chatbotResponses.education[Math.floor(Math.random() * chatbotResponses.education.length)];
  }
  
  if (message.match(/contact|email|phone|reach|linkedin|github|connect/)) {
    return chatbotResponses.contact[Math.floor(Math.random() * chatbotResponses.contact.length)];
  }
  
  if (message.match(/llm|large language|gpt|bert|openai|nlp|natural language/)) {
    return chatbotResponses.llm[Math.floor(Math.random() * chatbotResponses.llm.length)];
  }
  
  if (message.match(/deploy|production|aws|cloud|lambda|api/)) {
    return chatbotResponses.deployment[Math.floor(Math.random() * chatbotResponses.deployment.length)];
  }
  
  return chatbotResponses.default[Math.floor(Math.random() * chatbotResponses.default.length)];
};