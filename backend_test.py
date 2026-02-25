#!/usr/bin/env python3
"""
Backend API Testing for AI Engineer Portfolio
Tests all API endpoints with proper error handling and validation
"""

import requests
import json
from datetime import datetime
import uuid

# Use the production URL from frontend/.env
BACKEND_URL = "https://ml-portfolio-hub.preview.emergentagent.com/api"

def test_root_endpoint():
    """Test GET /api/ - Root endpoint"""
    print("\n=== Testing Root Endpoint ===")
    try:
        response = requests.get(f"{BACKEND_URL}/")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if "message" in data and "Portfolio API" in data["message"]:
                print("✅ Root endpoint working correctly")
                return True
            else:
                print("❌ Root endpoint response format incorrect")
                return False
        else:
            print("❌ Root endpoint failed")
            return False
            
    except Exception as e:
        print(f"❌ Root endpoint error: {str(e)}")
        return False

def test_contact_form():
    """Test POST /api/contact - Contact form submission"""
    print("\n=== Testing Contact Form Submission ===")
    try:
        test_data = {
            "name": "Test User",
            "email": "test@example.com", 
            "subject": "Test Subject",
            "message": "This is a test message"
        }
        
        response = requests.post(f"{BACKEND_URL}/contact", json=test_data)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("success") is True and "id" in data:
                print("✅ Contact form submission working correctly")
                return True, data.get("id")
            else:
                print("❌ Contact form response format incorrect")
                return False, None
        else:
            print("❌ Contact form submission failed")
            return False, None
            
    except Exception as e:
        print(f"❌ Contact form error: {str(e)}")
        return False, None

def test_contact_form_validation():
    """Test POST /api/contact - Contact form validation"""
    print("\n=== Testing Contact Form Validation ===")
    try:
        # Test with invalid email
        invalid_data = {
            "name": "Test User",
            "email": "invalid-email", 
            "subject": "Test Subject",
            "message": "This is a test message"
        }
        
        response = requests.post(f"{BACKEND_URL}/contact", json=invalid_data)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 422:  # Validation error expected
            print("✅ Contact form validation working correctly")
            return True
        else:
            print("❌ Contact form validation not working properly")
            return False
            
    except Exception as e:
        print(f"❌ Contact form validation error: {str(e)}")
        return False

def test_get_contact_messages():
    """Test GET /api/contact/messages - Retrieve contact messages"""
    print("\n=== Testing Get Contact Messages ===")
    try:
        response = requests.get(f"{BACKEND_URL}/contact/messages")
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Retrieved {len(data)} messages")
            
            if isinstance(data, list):
                print("✅ Contact messages retrieval working correctly")
                if len(data) > 0:
                    print("Sample message structure:")
                    print(f"  - ID: {data[0].get('id', 'N/A')}")
                    print(f"  - Name: {data[0].get('name', 'N/A')}")
                    print(f"  - Email: {data[0].get('email', 'N/A')}")
                    print(f"  - Subject: {data[0].get('subject', 'N/A')}")
                return True
            else:
                print("❌ Contact messages response format incorrect")
                return False
        else:
            print("❌ Contact messages retrieval failed")
            return False
            
    except Exception as e:
        print(f"❌ Contact messages error: {str(e)}")
        return False

def test_analytics_tracking():
    """Test POST /api/analytics/track - Track page view"""
    print("\n=== Testing Analytics Tracking ===")
    try:
        test_data = {
            "page": "home",
            "action": "view"
        }
        
        response = requests.post(f"{BACKEND_URL}/analytics/track", json=test_data)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("success") is True:
                print("✅ Analytics tracking working correctly")
                return True
            else:
                print("❌ Analytics tracking response incorrect")
                return False
        else:
            print("❌ Analytics tracking failed")
            return False
            
    except Exception as e:
        print(f"❌ Analytics tracking error: {str(e)}")
        return False

def test_analytics_summary():
    """Test GET /api/analytics/summary - Get analytics summary"""
    print("\n=== Testing Analytics Summary ===")
    try:
        response = requests.get(f"{BACKEND_URL}/analytics/summary")
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {json.dumps(data, indent=2)}")
            
            expected_keys = ["total_views", "page_views", "recent_visits"]
            if all(key in data for key in expected_keys):
                print("✅ Analytics summary working correctly")
                return True
            else:
                print("❌ Analytics summary response format incorrect")
                return False
        else:
            print("❌ Analytics summary failed")
            return False
            
    except Exception as e:
        print(f"❌ Analytics summary error: {str(e)}")
        return False

def test_chatbot_message():
    """Test POST /api/chatbot/message - Send chatbot message"""
    print("\n=== Testing Chatbot Message ===")
    try:
        test_data = {
            "message": "What are your skills?"
        }
        
        response = requests.post(f"{BACKEND_URL}/chatbot/message", json=test_data)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {json.dumps(data, indent=2)}")
            
            expected_keys = ["response", "conversation_id"]
            if all(key in data for key in expected_keys):
                print("✅ Chatbot message working correctly")
                # Check if the response is a meaningful mock response
                if "skill" in data["response"].lower() or "python" in data["response"].lower():
                    print("✅ Chatbot provides relevant mock responses")
                return True
            else:
                print("❌ Chatbot message response format incorrect")
                return False
        else:
            print("❌ Chatbot message failed")
            return False
            
    except Exception as e:
        print(f"❌ Chatbot message error: {str(e)}")
        return False

def test_chatbot_conversation_continuity():
    """Test chatbot conversation continuity with conversation_id"""
    print("\n=== Testing Chatbot Conversation Continuity ===")
    try:
        # First message
        test_data_1 = {
            "message": "Hello"
        }
        
        response_1 = requests.post(f"{BACKEND_URL}/chatbot/message", json=test_data_1)
        
        if response_1.status_code == 200:
            data_1 = response_1.json()
            conversation_id = data_1.get("conversation_id")
            
            # Second message with same conversation_id
            test_data_2 = {
                "message": "Tell me about your projects",
                "conversation_id": conversation_id
            }
            
            response_2 = requests.post(f"{BACKEND_URL}/chatbot/message", json=test_data_2)
            
            if response_2.status_code == 200:
                data_2 = response_2.json()
                if data_2.get("conversation_id") == conversation_id:
                    print("✅ Chatbot conversation continuity working correctly")
                    return True
                else:
                    print("❌ Chatbot conversation ID not maintained")
                    return False
            else:
                print("❌ Second chatbot message failed")
                return False
        else:
            print("❌ First chatbot message failed")
            return False
            
    except Exception as e:
        print(f"❌ Chatbot conversation continuity error: {str(e)}")
        return False

def run_all_tests():
    """Run all backend tests and provide summary"""
    print("🚀 Starting Backend API Testing for AI Engineer Portfolio")
    print("=" * 60)
    
    results = {}
    
    # Test all endpoints
    results["root_endpoint"] = test_root_endpoint()
    results["contact_form"], contact_id = test_contact_form()
    results["contact_validation"] = test_contact_form_validation()
    results["get_messages"] = test_get_contact_messages()
    results["analytics_track"] = test_analytics_tracking()
    results["analytics_summary"] = test_analytics_summary()
    results["chatbot_message"] = test_chatbot_message()
    results["chatbot_continuity"] = test_chatbot_conversation_continuity()
    
    # Print summary
    print("\n" + "=" * 60)
    print("🏁 BACKEND API TEST SUMMARY")
    print("=" * 60)
    
    passed = sum(1 for result in results.values() if result is True)
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
    
    print(f"\nOverall: {passed}/{total} tests passed ({(passed/total)*100:.1f}%)")
    
    if passed == total:
        print("🎉 All backend tests passed successfully!")
        return True
    else:
        print("⚠️  Some backend tests failed. Check details above.")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    exit(0 if success else 1)