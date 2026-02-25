from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============ Models ============

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    read: bool = False

class AnalyticsTrack(BaseModel):
    page: str
    action: str = "view"
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class Analytics(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    page: str
    action: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    user_agent: Optional[str] = None

class ChatMessageRequest(BaseModel):
    message: str
    conversation_id: Optional[str] = None

class ChatMessageResponse(BaseModel):
    response: str
    conversation_id: str

class ChatConversation(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    conversation_id: str
    user_message: str
    bot_response: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)


# ============ Routes ============

@api_router.get("/")
async def root():
    return {"message": "Portfolio API - Roshni Kobula Raja"}


# Contact Form Routes
@api_router.post("/contact", response_model=dict)
async def create_contact_message(contact: ContactMessageCreate):
    """Submit a contact form message"""
    try:
        contact_dict = contact.dict()
        contact_obj = ContactMessage(**contact_dict)
        
        result = await db.contact_messages.insert_one(contact_obj.dict())
        
        logging.info(f"Contact message received from {contact.email}")
        
        return {
            "success": True,
            "message": "Message sent successfully! I'll get back to you soon.",
            "id": contact_obj.id
        }
    except Exception as e:
        logging.error(f"Error saving contact message: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to send message. Please try again.")


@api_router.get("/contact/messages", response_model=List[ContactMessage])
async def get_contact_messages():
    """Get all contact messages (for admin)"""
    try:
        messages = await db.contact_messages.find({}, {"_id": 0}).sort("timestamp", -1).limit(100).to_list(100)
        return [ContactMessage(**msg) for msg in messages]
    except Exception as e:
        logging.error(f"Error fetching contact messages: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch messages")


# Analytics Routes
@api_router.post("/analytics/track")
async def track_analytics(analytics: AnalyticsTrack):
    """Track page view or action"""
    try:
        analytics_dict = analytics.dict()
        analytics_obj = Analytics(**analytics_dict)
        
        await db.analytics.insert_one(analytics_obj.dict())
        
        return {"success": True}
    except Exception as e:
        logging.error(f"Error tracking analytics: {str(e)}")
        return {"success": False}


@api_router.get("/analytics/summary")
async def get_analytics_summary():
    """Get analytics summary"""
    try:
        # Use aggregation for efficient querying
        pipeline = [
            {
                "$facet": {
                    "total": [{"$count": "count"}],
                    "by_page": [
                        {"$group": {"_id": "$page", "count": {"$sum": 1}}}
                    ],
                    "recent": [
                        {"$sort": {"timestamp": -1}},
                        {"$limit": 10},
                        {"$project": {"_id": 0, "page": 1, "action": 1, "timestamp": 1}}
                    ]
                }
            }
        ]
        
        result = await db.analytics.aggregate(pipeline).to_list(1)
        
        if result:
            data = result[0]
            total_views = data["total"][0]["count"] if data["total"] else 0
            
            # Build page_views dict
            page_views = {
                "home": 0,
                "projects": 0,
                "skills": 0,
                "about": 0,
                "certifications": 0,
                "contact": 0
            }
            
            for item in data.get("by_page", []):
                if item["_id"] in page_views:
                    page_views[item["_id"]] = item["count"]
            
            recent_visits = data.get("recent", [])
        else:
            total_views = 0
            page_views = {"home": 0, "projects": 0, "skills": 0, "about": 0, "certifications": 0, "contact": 0}
            recent_visits = []
        
        return {
            "total_views": total_views,
            "page_views": page_views,
            "recent_visits": recent_visits
        }
    except Exception as e:
        logging.error(f"Error fetching analytics: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch analytics")


# Chatbot Routes (Mock for now, ready for LLM integration)
@api_router.post("/chatbot/message", response_model=ChatMessageResponse)
async def chat_message(chat_request: ChatMessageRequest):
    """Process chatbot message (mock responses for now)"""
    try:
        # Generate or use existing conversation_id
        conversation_id = chat_request.conversation_id or str(uuid.uuid4())
        
        # Mock response logic (same as frontend)
        bot_response = get_mock_chatbot_response(chat_request.message)
        
        # Save conversation to database
        conversation = ChatConversation(
            conversation_id=conversation_id,
            user_message=chat_request.message,
            bot_response=bot_response
        )
        
        await db.chat_conversations.insert_one(conversation.dict())
        
        return ChatMessageResponse(
            response=bot_response,
            conversation_id=conversation_id
        )
    except Exception as e:
        logging.error(f"Error processing chat message: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to process message")


def get_mock_chatbot_response(message: str) -> str:
    """Mock chatbot response logic"""
    message_lower = message.lower()
    
    if any(word in message_lower for word in ['hello', 'hi', 'hey', 'greetings']):
        return "Hi! I'm Roshni's AI assistant. I can answer questions about her background, skills, projects, and experience. What would you like to know?"
    
    if any(word in message_lower for word in ['skill', 'technology', 'tech stack', 'programming', 'language', 'framework']):
        return "Roshni has strong technical skills including Python, C, C++, SQL, and R. In AI/ML, she's experienced with Pandas, NumPy, Scikit-Learn, OpenCV, and LLMs like BERT and OpenAI models. She also has cloud experience with AWS (Lambda, S3, Cognito) and GCP."
    
    if any(word in message_lower for word in ['project', 'work', 'built', 'developed', 'portfolio']):
        return "Roshni has worked on three major projects: 1) CS Career Pathway Explorer - an LLM-based recommendation engine (in progress), 2) AI-Driven Sentiment Analysis on Warzone Tweets achieving 94% accuracy, and 3) Anomaly Detection System for CCTV Footage using LSTM with 92% accuracy."
    
    if any(word in message_lower for word in ['experience', 'intern', 'job', 'company', 'kanini', 'dallas', 'texas']):
        return "Roshni has internship experience at Kanini (Data Analyst Intern, Aug-Dec 2023) where she built NLP pipelines and ML-powered web apps, and at UT Dallas (AI/ML Intern, Jun-Aug 2022) where she worked on audio classification achieving 82% accuracy."
    
    if any(word in message_lower for word in ['education', 'degree', 'university', 'college', 'study', 'course', 'binghamton', 'gpa']):
        return "Roshni is currently pursuing a Master of Science in Computer Science at Binghamton University (expected May 2026, GPA: 3.15/4.00). She completed her Bachelor of Technology in Information Technology from Rajalakshmi Engineering College, India in May 2024 (GPA: 3.45/4.00)."
    
    if any(word in message_lower for word in ['contact', 'email', 'phone', 'reach', 'linkedin', 'github', 'connect']):
        return "You can reach Roshni at rkobularaja@binghamton.edu or roshnikobula2020@gmail.com. She's also on LinkedIn (linkedin.com/in/roshni-kobula-raja) and GitHub (github.com/roshni2020). Her phone number is 607-297-9724."
    
    if any(word in message_lower for word in ['llm', 'large language', 'gpt', 'bert', 'openai', 'nlp', 'natural language']):
        return "Roshni has hands-on experience with Large Language Models including OpenAI's GPT models and BERT. She's built NLP pipelines using OpenAI embeddings, worked with BERTopic for topic modeling, and is currently developing an LLM-based recommendation system with fine-tuning techniques."
    
    if any(word in message_lower for word in ['deploy', 'production', 'aws', 'cloud', 'lambda', 'api']):
        return "Roshni has deployed multiple ML systems including Streamlit dashboards for sentiment analysis and anomaly detection. She's experienced with FastAPI for backend services, and is working with AWS services like Lambda, S3, and Cognito for cloud deployment."
    
    return "I can help you learn about Roshni's skills, projects, experience, education, or how to contact her. What specific area are you interested in?"


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()